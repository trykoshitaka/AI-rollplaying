/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { useUI } from '../lib/state';

export default function Header() {
  const { toggleSidebar } = useUI();

  return (
    <header>
      <div className="header-left">
        <h1>Gemini API 営業ロールプレイング</h1>
        <p>AI顧客との会話を通じて、営業スキルを磨きましょう。</p>
        <p>右上の設定からシナリオやAIの性格をカスタマイズできます。</p>
      </div>
      <div className="header-right">
        <button
          className="settings-button"
          onClick={toggleSidebar}
          aria-label="設定"
        >
          <span className="icon">tune</span>
        </button>
      </div>
    </header>
  );
}
