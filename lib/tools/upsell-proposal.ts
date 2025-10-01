/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { FunctionCall } from '../state';
import { FunctionResponseScheduling } from '@google/genai';

export const upsellProposalTools: FunctionCall[] = [
  {
    name: '上位プランの情報を提示',
    description: '現在利用中のプランより上位のプランの機能や価格を提示します。',
    parameters: {
      type: 'OBJECT',
      properties: {
        currentPlan: {
          type: 'STRING',
          description: '顧客が現在利用しているプラン名',
        },
      },
      required: ['currentPlan'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: 'アップグレードの見積もりを作成',
    description: '指定された上位プランへのアップグレードにかかる費用を見積もります。',
    parameters: {
      type: 'OBJECT',
      properties: {
        customerId: {
          type: 'STRING',
          description: '顧客のID',
        },
        targetPlan: {
          type: 'STRING',
          description: 'アップグレード先のプラン名',
        },
      },
      required: ['customerId', 'targetPlan'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: 'トライアル期間を設定',
    description: '上位プランの機能を試せるトライアル期間を設定します。',
    parameters: {
      type: 'OBJECT',
      properties: {
        customerId: {
          type: 'STRING',
          description: '顧客のID',
        },
        planToTrial: {
          type: 'STRING',
          description: 'トライアル対象のプラン名',
        },
        durationDays: {
          type: 'NUMBER',
          description: 'トライアル期間の日数',
        },
      },
      required: ['customerId', 'planToTrial', 'durationDays'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
];
