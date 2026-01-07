"use client"
import React from 'react'
import { useState } from 'react'
import { toast } from "sonner"
import Link from 'next/link'
import { useRouter } from 'next/navigation';

const Shorten = () => {
    const [url, setUrl] = useState("")
    const [shortUrl, setShortUrl] = useState("")
    const [isGenerated, setIsGenerated] = useState(false)
    const [generatedUrl, setGeneratedUrl] = useState("")
    const [isLoading, setIsLoading] = useState(false) // Added this back for loading state if needed, or I can remove if user wants strict original
    const [copied, setCopied] = useState(false)

    const handleUrlChange = (e) => {
        const inputValue = e.target.value;
        setUrl(inputValue);
        setIsGenerated(false);
    };

    const handleShortUrlChange = (e) => {
        const inputValue = e.target.value;
        setShortUrl(inputValue);
        setIsGenerated(false);
    };

    const generateUrl = async (e) => {
        if (e) e.preventDefault();
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        setIsLoading(true);
        try {
            if (url && shortUrl) {
                const response = await fetch("/api/generate", {
                    method: "POST",
                    headers: myHeaders,
                    body: JSON.stringify({
                        url: url,
                        shortUrl: shortUrl
                    }),
                    redirect: "follow"
                });

                const result = await response.text();
                const parsedResult = JSON.parse(result);
                toast.success(parsedResult.message, {
                    description: ""
                });
                setIsGenerated(true)
                setGeneratedUrl(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`)
            }
        } catch (error) {
            toast.error(error.message || error.toString());
        } finally {
            setIsLoading(false);
        }
    }

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(generatedUrl);
            setCopied(true);
            toast.success("Copied!");
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            toast.error("Failed to copy");
        }
    };

    return (
        <div className="min-h-screen py-24 px-6 bg-background text-foreground transition-colors duration-500">
            <div className='mx-auto max-w-xl glass p-8 md:p-10 rounded-3xl shadow-sm border-border animate-in fade-in zoom-in duration-500'>
                <h1 className='text-3xl font-extrabold text-center mb-8 gradient-text tracking-tight'>Create a Short Link</h1>
                <form onSubmit={generateUrl} className='flex flex-col gap-6'>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest ml-1">Destination URL</label>
                        <input
                            type="text"
                            value={url}
                            className='p-4 bg-muted/30 border border-transparent rounded-xl outline-none focus:bg-background focus:border-primary/30 transition-all text-sm'
                            placeholder='https://example.com/long-link'
                            onChange={handleUrlChange}
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest ml-1">Custom Alias</label>
                        <input
                            type="text"
                            value={shortUrl}
                            className='p-4 bg-muted/30 border border-transparent rounded-xl outline-none focus:bg-background focus:border-primary/30 transition-all text-sm'
                            placeholder='my-alias'
                            onChange={handleShortUrlChange}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className='p-4 gradient-bg text-white font-bold rounded-xl shadow-sm hover:shadow-md transition-all active:scale-95 disabled:opacity-50 text-sm'
                    >
                        {isLoading ? "Extending..." : "Shorten Link"}
                    </button>
                </form>

                {generatedUrl && (
                    <div className="mt-10 animate-in fade-in slide-in-from-top-2 duration-500">
                        <div className="glass p-5 rounded-2xl border-primary/10 flex flex-col items-center gap-4">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Link Created</p>
                            <div className="flex flex-col md:flex-row items-center gap-3 w-full">
                                <div className="flex-grow bg-muted px-4 py-3 rounded-xl border border-border font-mono text-center md:text-left overflow-hidden text-ellipsis whitespace-nowrap text-primary text-sm">
                                    {generatedUrl}
                                </div>
                                <button
                                    onClick={copyToClipboard}
                                    className="w-full md:w-auto px-6 py-3 gradient-bg text-white font-bold rounded-xl shadow-sm hover:scale-105 transition-all text-sm"
                                >
                                    {copied ? "Copied!" : "Copy"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Shorten
