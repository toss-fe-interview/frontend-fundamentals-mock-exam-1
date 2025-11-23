import { useForm, FormProvider } from 'react-hook-form';
import { Border, NavigationBar } from 'tosslib';

import { FormSection } from './components/FormSection';
import { TabSection } from './components/TabSection';

import { FormValues } from './types/Form';

export function SavingsCalculatorPage() {
  const methods = useForm<FormValues>({
    defaultValues: {
      savingTerms: 12,
    },
  });

  return (
    <>
      <FormProvider {...methods}>
        <NavigationBar title="적금 계산기" />
        <FormSection />
        <Border height={16} />
        <TabSection />
      </FormProvider>
    </>
  );
}
