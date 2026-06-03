import { describe, it, expect } from 'vitest';
import { analyzeConversation } from '@/lib/diagnosisEngine';

describe('diagnosis follow-up handling', () => {
  it('does not re-ask a previously asked follow-up question', async () => {
    const messages = [
      { role: 'assistant', content: 'Do you have chest pain?' },
      // user didn't answer chest pain, but later provides other symptoms
      { role: 'user', content: 'I have fever and cough' },
    ];

    const result = await analyzeConversation(messages as any, 'en');
    console.log('ANALYZE RESULT', JSON.stringify(result, null, 2));

    // The returned follow-up question should not be the chest pain question again
    expect(result.followUpQuestion).not.toEqual('Do you have chest pain?');
  });

  it('does not repeat the same smell follow-up after a negative answer', async () => {
    const messages = [
      { role: 'assistant', content: 'Did you lose your sense of smell?' },
      { role: 'user', content: 'no' },
    ];

    const result = await analyzeConversation(messages as any, 'en');
    console.log('SMELL RESULT', JSON.stringify(result, null, 2));

    expect(result.followUpQuestion).not.toEqual('Did you lose your sense of smell?');
  });

  it('keeps asked follow-ups retired until final prediction', async () => {
    const messages = [
      { role: 'assistant', content: 'Did you lose your sense of smell?' },
      { role: 'user', content: 'no' },
      { role: 'assistant', content: 'I need one more detail: Do you have breathing difficulty?' },
      { role: 'user', content: 'no' },
    ];

    const result = await analyzeConversation(messages as any, 'en');
    expect(result.followUpQuestion).not.toEqual('Did you lose your sense of smell?');
  });
});
