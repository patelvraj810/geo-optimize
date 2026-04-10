// Test script to verify GEO analysis functionality
const { runGeoAnalysis, calculateGeoScore } = require('./src/lib/geo-engine');

async function testAnalysis() {
  console.log('Testing GEO Analysis Engine...\n');

  const testRequest = {
    url: 'https://openai.com',
    brand_name: 'OpenAI',
    queries: [
      'best AI research company',
      'what is OpenAI',
      'AI language models',
      'ChatGPT alternatives',
      'artificial intelligence research'
    ]
  };

  try {
    console.log('Running analysis for:', testRequest.brand_name);
    const results = await runGeoAnalysis(testRequest);
    
    console.log('\n=== Analysis Results ===');
    console.log('Visibility Score:', results.visibility.score);
    console.log('Content Score:', results.content.score);
    console.log('Citations Score:', results.citations.score);
    
    const geoScore = calculateGeoScore(results);
    console.log('Overall GEO Score:', geoScore);
    
    console.log('\n=== Recommendations ===');
    results.recommendations.slice(0, 3).forEach((rec, i) => {
      console.log(`${i+1}. [${rec.priority}] ${rec.title}`);
    });
    
    console.log('\n✅ Analysis completed successfully!');
    
  } catch (error) {
    console.error('❌ Analysis failed:', error.message);
    process.exit(1);
  }
}

testAnalysis();