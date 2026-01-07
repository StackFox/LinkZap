import { redirect, notFound } from "next/navigation"
import connectionToDB from "@/lib/mongodb";
import Url from "@/models/UrlSchema";
// Issue: unable to redirect
export default async function ShortUrlPage({ params }) {
    const { shortUrlPage } = await params;
    console.log("Looking for shortUrl:", shortUrlPage);
    
    await connectionToDB();
    console.log('Connected to DB');
    
    const urlDoc = await Url.findOne({ shortUrl: shortUrlPage });
    console.log('Found urlDoc:', urlDoc);
    
    if (!urlDoc) {
        console.log('No document found');
        notFound();
    }
    
    console.log('Redirecting to:', urlDoc.url);
    redirect(urlDoc.url);
}