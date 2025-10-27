import { NextRequest, NextResponse } from 'next/server';
import { uploadImage } from '@/lib/cloudinary';
import connectDB from '@/lib/mongodb';
import Media from '@/models/Media';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const formData = await request.formData();
    const files = formData.getAll('images') as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No files provided' }, { status: 400 });
    }

    const mediaIds: string[] = [];

    for (const file of files) {
      // Convert file to buffer
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Upload to Cloudinary
      const uploadResult = await uploadImage(buffer, 'vamboo-woods/products') as { secure_url: string; public_id: string };

      // Save to database
      const media = new Media({
        url: uploadResult.secure_url,
        publicId: uploadResult.public_id,
      });

      const savedMedia = await media.save();
      mediaIds.push(savedMedia._id.toString());
    }

    return NextResponse.json({ mediaIds });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}