import Docker from 'dockerode';
import { NextResponse } from 'next/server';

const docker = process.platform === 'win32' 
  ? new Docker({ socketPath: '//./pipe/docker_engine' })
  : new Docker({ socketPath: '/var/run/docker.sock' });

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const stream = new ReadableStream({
    async start(controller) {
      const container = docker.getContainer(id);
      
      try {
        const logStream = await container.logs({
          follow: true,
          stdout: true,
          stderr: true,
          tail: 50
        }) as unknown as NodeJS.ReadableStream;

        logStream.on('data', (chunk) => {
          // Docker logs are multiplexed; the first 8 bytes are the header
          // [stream_type, 0, 0, 0, size1, size2, size3, size4]
          // If we want to be safe, we should check if chunk.length > 8
          if (chunk.length > 8) {
             const cleanLine = chunk.toString('utf8', 8);
             controller.enqueue(`data: ${JSON.stringify({ line: cleanLine })}\n\n`);
          } else {
             controller.enqueue(`data: ${JSON.stringify({ line: chunk.toString('utf8') })}\n\n`);
          }
        });

        req.signal.onabort = () => {
          if ('destroy' in logStream && typeof logStream.destroy === 'function') {
             logStream.destroy();
          }
          controller.close();
        };
      } catch (e) {
        console.error("Log Stream Error:", e);
        controller.error(e);
      }
    }
  });

  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
