import SEOReport from '../SEOReport';

export default function SEOReportExample() {
  return (
    <SEOReport
      url="https://example.com"
      score={78}
      titleReview="Title tag is well-optimized with 58 characters. Consider adding your brand name for better recognition."
      descriptionReview="Meta description is good at 148 characters. It's compelling and includes relevant keywords."
      headings={{
        h1: 1,
        h2: 5,
        h3: 12
      }}
      altTextIssues="Found 8 images without ALT text. Adding descriptive ALT text improves accessibility and SEO."
      linkSummary="Good balance with 23 internal links and 7 external links. All links are functional and relevant."
      suggestions={[
        "Add ALT text to all images to improve accessibility and SEO rankings",
        "Optimize page load speed by compressing images and minifying CSS/JS files",
        "Include more internal links to improve site navigation and distribute page authority",
        "Update meta description to include primary target keywords naturally",
        "Add structured data markup (Schema.org) to enhance search result appearance"
      ]}
      keywords={[
        "web development",
        "SEO optimization",
        "digital marketing",
        "content strategy",
        "user experience"
      ]}
      summary="Your website demonstrates solid SEO fundamentals with a well-structured heading hierarchy and good meta tag implementation. The primary areas for improvement are image optimization (adding ALT text) and page speed enhancement. Focus on these quick wins to boost your score into the excellent range."
      onAnalyzeNew={() => console.log('Analyze new site')}
    />
  );
}
