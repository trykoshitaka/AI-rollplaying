/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { FunctionCall } from '../state';
import { FunctionResponseScheduling } from '@google/genai';

export const customerClaimTools: FunctionCall[] = [
  {
    name: '顧客情報を照会',
    description: '顧客IDやメールアドレスから、顧客の契約情報や過去の対応履歴を照会します。',
    parameters: {
      type: 'OBJECT',
      properties: {
        customerId: {
          type: 'STRING',
          description: '顧客のID',
        },
        customerEmail: {
          type: 'STRING',
          description: '顧客のメールアドレス',
        },
      },
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: '返金処理を実行',
    description: '顧客に対して返金処理を実行します。',
    parameters: {
      type: 'OBJECT',
      properties: {
        orderId: {
          type: 'STRING',
          description: '返金対象の注文ID',
        },
        amount: {
          type: 'NUMBER',
          description: '返金額',
        },
        reason: {
          type: 'STRING',
          description: '返金の理由',
        },
      },
      required: ['orderId', 'amount'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: '上位の担当者にエスカレーション',
    description: '対応が困難な場合に、上位の担当者に対応を引き継ぎます。',
    parameters: {
      type: 'OBJECT',
      properties: {
        caseId: {
          type: 'STRING',
          description: '現在の対応ケースID',
        },
        summary: {
          type: 'STRING',
          description: 'エスカレーションする理由と状況の要約',
        },
      },
      required: ['caseId', 'summary'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
];
