import { Suspense } from 'react';
import AllPromptsClient from '@/components/prompts/AllPromptsClient';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export const metadata = { title: 'All Prompts — PromptGrid AI' };

export default function AllPromptsPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <AllPromptsClient />
    </Suspense>
  );
}
