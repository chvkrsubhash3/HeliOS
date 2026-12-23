import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and pages opened from a file
    const box = document.createElement('textarea');
    box.value = text;
    box.style.cssText = 'position:fixed;top:-9999px';
    document.body.appendChild(box);
    box.select();
    const ok = document.execCommand('copy');
    box.remove();
    return ok;
  }
}

export function CopyButton({ value, label = 'Copy' }: { value: string; label?: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'fail'>('idle');
  const copy = async () => {
    setState((await copyText(value)) ? 'done' : 'fail');
    window.setTimeout(() => setState('idle'), 1800);
  };
  return (
    <button type="button" className="copy" onClick={copy}>
      {state === 'done' ? <Check aria-hidden /> : <Copy aria-hidden />}
      <span aria-live="polite">{state === 'done' ? 'Copied' : state === 'fail' ? 'Select and copy it' : label}</span>
    </button>
  );
}

export function CommandBlock({ code, label }: { code: string; label: string }) {
  return (
    <div className="cmd">
      <div><span>{label}</span><CopyButton value={code} /></div>
      <pre tabIndex={0}><code>{code}</code></pre>
    </div>
  );
}
