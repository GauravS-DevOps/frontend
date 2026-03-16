interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
      {language && (
        <div className="border-b border-slate-700 bg-slate-800/50 px-4 py-2">
          <span className="text-xs font-medium text-slate-400">{language}</span>
        </div>
      )}
      <pre className="overflow-x-auto p-4">
        <code className="text-sm text-slate-300">{code}</code>
      </pre>
    </div>
  );
}
