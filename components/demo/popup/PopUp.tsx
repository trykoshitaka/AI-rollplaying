/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import './PopUp.css';

interface PopUpProps {
  onClose: () => void;
}

const PopUp: React.FC<PopUpProps> = ({ onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <h2>Gemini API 営業ロールプレイングへようこそ！</h2>
        <p>AI顧客との会話を通じて、営業スキルを向上させるためのサンドボックスです。</p>
        <p>使い方:</p>
        <ol>
          <li><span className="icon">play_circle</span>再生ボタンを押して、会話を開始します。</li>
          <li><span className="icon">mic</span>マイクボタンを押して、顧客役のAIに話しかけてみましょう。</li>
          <li><span className="icon">settings</span>右上の設定から、顧客の性格や利用できるツールを自由にカスタマイズできます。</li>
        </ol>
        <button onClick={onClose}>始めましょう</button>
      </div>
    </div>
  );
};

export default PopUp;