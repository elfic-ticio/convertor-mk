'use server';

import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

interface ConversionData {
  fileName: string;
  fileType: string;
  fileSize: number;
  markdown: string;
}

export async function saveConversion(data: ConversionData) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { success: false, error: 'Not authenticated' };
  }

  try {
    const conversion = await prisma.conversion.create({
      data: {
        userId: session.user.id,
        fileName: data.fileName,
        fileType: data.fileType,
        fileSize: data.fileSize,
        markdown: data.markdown,
      },
    });

    return { success: true, id: conversion.id };
  } catch (error) {
    console.error('Error saving conversion:', error);
    return { success: false, error: 'Failed to save conversion' };
  }
}

export async function getUserConversions() {
  const session = await auth();
  
  if (!session?.user?.id) {
    return [];
  }

  try {
    const conversions = await prisma.conversion.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return conversions;
  } catch (error) {
    console.error('Error fetching conversions:', error);
    return [];
  }
}

export async function registerUser(email: string, password: string, name: string) {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { success: false, error: 'Email already in use' };
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });

    return { success: true, user };
  } catch (error) {
    console.error('Error registering user:', error);
    return { success: false, error: 'Failed to register user' };
  }
}