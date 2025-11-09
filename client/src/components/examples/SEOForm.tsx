import SEOForm from '../SEOForm';

export default function SEOFormExample() {
  return (
    <SEOForm 
      onAnalyze={(url) => console.log('Analyze:', url)} 
      isLoading={false}
    />
  );
}
