/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import './WelcomeScreen.css';
import { useTools, Template } from '../../../lib/state';

const welcomeContent: Record<Template, { title: string; description: string; prompts: string[] }> = {
  'sales-roleplay': {
    title: '営業ロールプレイング',
    description: 'AI顧客を相手に、商品説明や反論処理の練習をしましょう。',
    prompts: [
      '製品について詳しく教えてください。',
      '価格が高いですね。',
      '導入事例はありますか？',
    ],
  },
  'customer-claim': {
    title: 'クレーム対応',
    description: '怒っている顧客への対応をシミュレーションし、冷静な対応力を養います。',
    prompts: [
      '製品が期待通りに動作しません。',
      'サポートの対応が遅いです。',
      '解約したいのですが。',
    ],
  },
  'upsell-proposal': {
    title: 'アップセル提案',
    description: '既存顧客への追加提案を行い、顧客単価向上を目指しましょう。',
    prompts: [
      '新しい機能に興味があります。',
      '今のプランで満足しています。',
      '他社製品と比較しています。',
    ],
  },
};

const WelcomeScreen: React.FC = () => {
  const { template, setTemplate } = useTools();
  const { title, description, prompts } = welcomeContent[template];
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="title-container">
          <span className="welcome-icon">mic</span>
          <div className="title-selector">
            <select value={template} onChange={(e) => setTemplate(e.target.value as Template)} aria-label="テンプレートを選択">
              <option value="sales-roleplay">営業ロールプレイング</option>
              <option value="customer-claim">クレーム対応</option>
              <option value="upsell-proposal">アップセル提案</option>
            </select>
            <span className="icon">arrow_drop_down</span>
          </div>
        </div>
        <p>{description}</p>
        <div className="example-prompts">
          {prompts.map((prompt, index) => (
            <div key={index} className="prompt">{prompt}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;