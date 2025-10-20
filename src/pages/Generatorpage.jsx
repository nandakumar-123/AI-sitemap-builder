import React, { useState } from 'react'

const Generatorpage = () => {
    const [idea, setIdea] = useState("");
    const [sitemap, setSitemap] = useState([]);
    const [loading, setLoadind] = useState(false);

    const generate = async () => {
        setLoadind(true);

        const prompt = `Generate a structured sitemap in clean JSON format for: ${idea}.
Only return raw JSON without explanation, markdown, or code blocks.
Example:
[
    "Home",
    "features",
    {"dashboard":["profile", "setting"]}
]`;

        try {
            const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: 'POST',
                headers: {
                    Authorization: 'Bearer  YOUR_API_KEY_OPENROUTER',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'anthropic/claude-3-haiku:beta',
                    messages: [{ role: 'user', content: prompt }],
                }),
            });

            const data = await res.json();
            const text = data?.choices?.[0]?.message?.content || "";
            const parsed = JSON.parse(text);
            setSitemap(parsed);
            setIdea("");
        } catch (err) {
            alert("Couldn't parse AI response");
        } finally {
            setLoadind(false);
        }
    }

    const renderTree = (node, depth = 0) => {
        if (typeof node === "string") {
            return (
                <div className={`pl-${depth * 4} flex items-center gap-2`}>
                    <span>📃</span>
                    <span>{node}</span>
                </div>
            )
        }

        return Object.entries(node).map(([folder, children], i) => (
            <div key={i} className={`pl-${depth * 4} border-l border-white/20 ml-2`}>
                <div className='flex items-center gap-2 my-1'>
                    <span>📰</span>
                    <span className='font-semibold'>{folder}</span>
                </div>
                <div className='ml-4'>
                    {Array.isArray(children)
                        ? children.map((child, index) => <div key={index}>{renderTree(child, depth + 1)}</div>)
                        : renderTree(children, depth + 1)}
                </div>
            </div>
        ))
    }

    return (
        <div className='min-h-screen bg-gradient-to-br from-[#15162c] to-[#0f0c29] text-white text-center p-6'>
            <h2 className='text-3xl font-bold mb-4'>🧠 Describe Your App</h2>

            <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder='E.g. A travel booking website with user dashboard'
                className='w-full max-w-2xl p-4 rounded border bg-white/10 border-white/20 mb-4'
            />

            <div className='flex justify-center mb-6'>
                <button
                    className='px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full'
                    onClick={generate}
                    disabled={loading}>
                    {loading ? "Generating..." : "Generate Sitemap"}
                </button>
            </div>

            <div className='mt-6 max-w-2xl mx-auto flex flex-col items-start'>
                <h3 className='mb-2 text-lg font-semibold'>📦 Generated Sitemap</h3>
                {sitemap.length > 0 ? (
                    <ul className='list-disc list-inside text-white/90 w-full'>
                        {sitemap.map((node, i) => (
                            <li key={i}>
                                {renderTree(node)}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className='text-white/50'>No sitemap generated yet.</p>
                )}
            </div>
        </div>
    )
}

export default Generatorpage
