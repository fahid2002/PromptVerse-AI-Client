'use client';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import AddPromptForm from '@/components/dashboard/AddPromptForm';

export default function AddPromptPage() {
  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-black mb-2">Add Prompt</h1>
        <p className="muted text-sm mb-8">Submit a new prompt. It will go live after admin approval.</p>
        <div className="hard-card rounded-[2rem] p-7">
          <AddPromptForm />
        </div>
      </div>
    </DashboardLayout>
  );
}
