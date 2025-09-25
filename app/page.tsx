import { cookies, draftMode } from 'next/headers';
import { Suspense } from 'react';
import { FormStatusLabel } from './FormStatus';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const draft = await draftMode();

  const metaData = draft.isEnabled
    ? await getDraftMetadata()
    : await getProdMetadata();

  return metaData;
}

async function getDraftMetadata() {
  await new Promise((resolve) => setTimeout(resolve, 1_000));
  const random = Math.random() * 100;
  return { title: `Draft title: ${Math.floor(random)}` };
}

async function getProdMetadata() {
  'use cache';
  await new Promise((resolve) => setTimeout(resolve, 1_000));
  const random = Math.random() * 100;
  return { title: `Prod title: ${Math.floor(random)}` };
}

async function toggleDraftMode() {
  'use server';

  const draft = await draftMode();

  if (draft.isEnabled) {
    draft.disable();
  } else {
    draft.enable();
  }
}

export default async function Home() {
  const isDraftMode = (await draftMode()).isEnabled;

  return (
    <main className="m-8">
      <div className="border p-4 mb-4">
        <p>Draft mode: {isDraftMode ? 'On' : 'Off'}</p>

        <form action={toggleDraftMode}>
          <button className="bg-blue-500 text-white px-2 py-1 rounded font-medium">
            <FormStatusLabel idle="Toggle" pending="Toggling..." />
          </button>
        </form>
      </div>

      <Suspense fallback="Loading live data...">
        {isDraftMode ? <DynamicRSC /> : <CachedRSC />}
      </Suspense>
    </main>
  );
}

async function CachedRSC() {
  'use cache';

  await new Promise((resolve) => setTimeout(resolve, 1_000));
  const random = Math.random();

  return <p>Random number: {random}</p>;
}

async function DynamicRSC() {
  await new Promise((resolve) => setTimeout(resolve, 1_000));
  const random = Math.random();

  const jar = await cookies();

  return (
    <div>
      <p>Random number: {random}</p>
      <p>First cookie:</p>
      <pre>{JSON.stringify(jar.getAll()[0], null, 2)}</pre>
    </div>
  );
}
