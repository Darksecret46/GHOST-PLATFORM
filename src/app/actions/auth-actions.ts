"use server"
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const VERIFICATION_CODE_EXPIRY_MINS = 5;

/**
 * 1. REGISTER
 */
export async function registerUser(prevState: unknown, formData: FormData) {
  const email = formData.get('email') as string;
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;
  const country = formData.get('country') as string;

  if (!email || !username || !password || !country) return { error: "Missing fields" };

  const existingUser = await prisma.user.findFirst({
    where: { OR: [{ email }, { username }] }
  });

  if (existingUser) return { error: "User or Email already exists" };

  const hashedPassword = await bcrypt.hash(password, 10);
  const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiry = new Date(Date.now() + VERIFICATION_CODE_EXPIRY_MINS * 60 * 1000);

  const user = await prisma.user.create({
    data: {
      email,
      username,
      password: hashedPassword,
      country,
      verificationCode,
      verificationExpiry: expiry
    }
  });

  console.log(`[AUTH] Verification code for ${email}: ${verificationCode}`); 
  
  const cookieStore = await cookies();
  cookieStore.set('pending_verification_id', user.id, { maxAge: 600 });
  
  redirect('/auth/verify');
}

/**
 * 2. VERIFY CODE
 */
export async function verifyUserCode(code: string) {
  const cookieStore = await cookies();
  const userId = cookieStore.get('pending_verification_id')?.value;

  if (!userId) return { error: "Session expired. Please log in again." };

  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user || !user.verificationCode || !user.verificationExpiry) {
    return { error: "User not found or verification not requested." };
  }

  const now = new Date();
  if (now > user.verificationExpiry) {
    return { error: "Code expired. Please request a new one." };
  }

  if (user.verificationCode !== code) {
    return { error: "Invalid verification code." };
  }

  await prisma.user.update({
    where: { id: userId },
    data: { 
      emailVerified: true, 
      verificationCode: null, 
      verificationExpiry: null 
    }
  });

  cookieStore.set('ghost_session', userId, { maxAge: 60 * 60 * 24 * 7 }); 
  cookieStore.delete('pending_verification_id');

  redirect('/dashboard');
}

/**
 * 3. LOGIN
 */
export async function loginUser(prevState: unknown, formData: FormData) {
  const identifier = formData.get('identifier') as string; 
  const password = formData.get('password') as string;

  const user = await prisma.user.findFirst({
    where: { OR: [{ email: identifier }, { username: identifier }] }
  });

  if (!user) return { error: "Invalid credentials" };

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) return { error: "Invalid credentials" };

  const cookieStore = await cookies();

  if (!user.emailVerified) {
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + VERIFICATION_CODE_EXPIRY_MINS * 60 * 1000);
    
    await prisma.user.update({
      where: { id: user.id },
      data: { verificationCode, verificationExpiry: expiry }
    });

    console.log(`[AUTH] New Verification code for ${user.email}: ${verificationCode}`);
    cookieStore.set('pending_verification_id', user.id, { maxAge: 600 });
    redirect('/auth/verify');
  }

  cookieStore.set('ghost_session', user.id, { maxAge: 60 * 60 * 24 * 7 });
  redirect('/dashboard');
}

/**
 * 4. REQUEST NEW CODE
 */
export async function requestNewCode() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('pending_verification_id')?.value;

  if (!userId) return { error: "No session found. Please register/login again." };

  const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiry = new Date(Date.now() + VERIFICATION_CODE_EXPIRY_MINS * 60 * 1000);

  const user = await prisma.user.update({
    where: { id: userId },
    data: { verificationCode, verificationExpiry: expiry }
  });

  console.log(`[AUTH] Re-requested verification code for ${user.email}: ${verificationCode}`);
  return { success: "A new code has been sent to your email." };
}

/**
 * 5. CONNECT GITHUB (Simulated)
 */
export async function connectGithub() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('ghost_session')?.value;

  if (!userId) return { error: "Unauthorized" };

  // In a real app, this would be the callback from GitHub OAuth
  // For now, we simulate the connection with a mock username
  await prisma.user.update({
    where: { id: userId },
    data: {
      isGithubConnected: true,
      githubUsername: "ghost_dev_account"
    }
  });

  return { success: true };
}

/**
 * 6. DISCONNECT GITHUB
 */
export async function disconnectGithub() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('ghost_session')?.value;

  if (!userId) return { error: "Unauthorized" };

  await prisma.user.update({
    where: { id: userId },
    data: {
      isGithubConnected: false,
      githubUsername: null
    }
  });

  return { success: true };
}
