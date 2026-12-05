import { useEffect, useRef, useState } from 'react';

const bibtex = `@article{li2026eponax,
  title={EponaX: Recipes for Training and Deploying World-Action Models in the Real World},
  author={Li, Mingxiao and Shu, Zhijian and Yin, Wei and Xu, Jiawei and Jia, Mingkai and Liang, Alan and Zhong, Zhizhou and Li, Shiyao and Lu, Dongyue and Yue, Liang and others},
  journal={arXiv preprint arXiv:2611.35081},
  year={2026}
}`;

export function Citation() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const timer = useRef<number | undefined>(undefined);
  const code = useRef<HTMLElement>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(bibtex);
      setStatus('copied');
      timer.current = window.setTimeout(() => setStatus('idle'), 2000);
    } catch {
      const selection = window.getSelection();
      if (selection && code.current) {
        const range = document.createRange();
        range.selectNodeContents(code.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setStatus('manual');
    }
  }

  return <section className="citation story-section" id="citation" aria-labelledby="citation-title">
    <div className="story-wrap">
      <h2 id="citation-title">Citation</h2>
      <p><strong>If any part of our paper is helpful to your research, please consider citing our work. Thanks for your support!</strong></p>
      <div className="citation-box">
        <div className="citation-toolbar">
          <span>BibTeX</span>
          <button type="button" onClick={copy} aria-live="polite">{status === 'copied' ? 'Copied!' : 'Copy'}</button>
        </div>
        {status === 'manual' && <small role="status">Use your device’s copy command to copy the citation.</small>}
        <pre><code ref={code}>{bibtex}</code></pre>
      </div>
    </div>
  </section>;
}
