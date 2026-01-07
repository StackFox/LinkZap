import connectionToDB from "@/lib/mongodb";
import Url from "@/models/UrlSchema";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        await connectionToDB();
        const { url, shortUrl } = await request.json();
        const newUrl = new Url({ url, shortUrl });

        // Check if shortUrl already exists (optional if MongoDB enforces uniqueness)
        const existingUrlDoc = await Url.findOne({ shortUrl });
        if (existingUrlDoc) {
            return NextResponse.json({
                success: false,
                error: true,
                message: 'URL already exists'
            });
        }
        await newUrl.save(); // Only save once
        return NextResponse.json({
            success: true,
            error: false,
            message: 'URL saved to the database successfully'
        }, { status: 201 });
    } catch (err) {
        console.error(err);
        return NextResponse.json(
            { success: false, error: true, message: 'Failed to save URL' },
            { status: 500 }
        );
    }
}