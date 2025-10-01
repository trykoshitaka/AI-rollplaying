/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { FunctionResponseScheduling } from '@google/genai';
import { FunctionCall } from '../state';

export const salesRoleplayTools: FunctionCall[] = [
  {
    name: '製品資料を送付',
    description: '顧客に製品資料を送付します。',
    parameters: {
      type: 'OBJECT',
      properties: {
        email: {
          type: 'STRING',
          description: '資料を送付する顧客のメールアドレス',
        },
        productName: {
          type: 'STRING',
          description: '送付する製品の名前',
        },
      },
      required: ['email', 'productName'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: '見積もりを作成',
    description: '指定された内容で見積もりを作成し、提示します。',
    parameters: {
      type: 'OBJECT',
      properties: {
        productName: {
          type: 'STRING',
          description: '見積もり対象の製品名',
        },
        quantity: {
          type: 'NUMBER',
          description: '製品の数量',
        },
        plan: {
          type: 'STRING',
          description: '契約プラン（例：ベーシック、プロ、エンタープライズ）',
        },
      },
      required: ['productName', 'quantity', 'plan'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: '専門担当者に連携',
    description: '技術的な質問など、専門的な知識が必要な場合に担当者へ連携します。',
    parameters: {
      type: 'OBJECT',
      properties: {
        customerName: {
          type: 'STRING',
          description: '顧客の名前',
        },
        inquiryDetails: {
          type: 'STRING',
          description: '顧客からの問い合わせ内容の要約',
        },
      },
      required: ['customerName', 'inquiryDetails'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
];
