'use client';

import { useState } from 'react';

export default function CopyBlock({ label, text }: { label: string; text: string }) {
  const [message, setMessage] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setMessage('已复制');
    } catch {
      setMessage('请手动选中文字复制');
    }
  }

  return (
    <div className="jyd-copy-block">
      <div className="jyd-copy-toolbar">
        <span>{label}</span>
        <div>
          <span role="status">{message}</span>
          <button type="button" onClick={copy} aria-label={`复制${label}`}>复制</button>
        </div>
      </div>
      <pre><code>{text}</code></pre>
    </div>
  );
}
