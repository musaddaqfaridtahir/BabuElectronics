import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get('admin_session')?.value === 'authenticated';
  } catch {
    return false;
  }
}

export async function requireAdminAuth(): Promise<NextResponse | null> {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json(
      { error: 'Unauthorized. Please log in as Admin first.' },
      { status: 401 }
    );
  }
  return null;
}
