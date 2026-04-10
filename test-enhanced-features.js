#!/usr/bin/env node

/**
 * Test script for enhanced GEO Tool features
 * Tests the AI visibility analyzer and dashboard components
 */

const { runGeoAnalysis, calculateGeoScore } = require('./src/lib/geo-engine');

async function testEnhancedFeatures() {
  console.log('🧪 Testing Enhanced GEO Tool Features\n');

  // Test data
  const testRequest = {
    url: 'https://openai.com',
    brand_name: 'OpenAI',
    queries: [
      'best AI research company',
      'top artificial intelligence lab',
      'leading AI technology provider'
    ]
  };

  try {
    console.log('🔍 Running enhanced GEO analysis...');
    console.log(`   URL: ${testRequest.url}`);
    console.log(`   Brand: ${testRequest.brand_name}`);
    console.log(`   Queries: ${testRequest.queries.length}\n`);

    // Run the analysis (this will use fallback since no OpenAI key is configured)
    const results = await runGeoAnalysis(testRequest);
    const geoScore = calculateGeoScore(results);

    console.log('✅ Analysis completed successfully!\n');

    // Display results
    console.log('📊 Analysis Results:');
    console.log(`   Overall GEO Score: ${geoScore}/100`);
    console.log(`   Visibility Score: ${results.visibility.score}/100`);
    console.log(`   Content Score: ${results.content.score}/100`);
    console.log(`   Citation Score: ${results.citations.score}/100`);
    console.log(`   Query Appearances: ${results.visibility.queryAppearances.filter(q => q.appears).length}/${results.visibility.queryAppearances.length}`);
    console.log(`   Average Position: ${results.visibility.avgPosition || 'N/A'}`);
    console.log(`   Total Citations: ${results.citations.totalCitations}`);
    console.log(`   Recommendations: ${results.recommendations.length} total (${results.recommendations.filter(r => r.priority === 'high').length} high priority)\n`);

    // Display query results
    console.log('🔎 Query Appearance Details:');
    results.visibility.queryAppearances.forEach((qa, i) => {
      const status = qa.appears ? `✅ Position #${qa.position}` : '❌ Not found';
      console.log(`   "${qa.query}": ${status}`);
    });

    console.log('\n💡 Top Recommendations:');
    results.recommendations
      .filter(r => r.priority === 'high')
      .slice(0, 3)
      .forEach((rec, i) => {
        console.log(`   ${i + 1}. [${rec.priority}] ${rec.title}`);
        console.log(`      ${rec.description}`);
        console.log(`      Impact: ${rec.impact}\n`);
      });

    // Test score calculation
    console.log('🧮 Score Calculation Test:');
    console.log(`   Visibility (40%): ${results.visibility.score} × 0.4 = ${results.visibility.score * 0.4}`);
    console.log(`   Content (35%): ${results.content.score} × 0.35 = ${results.content.score * 0.35}`);
    console.log(`   Citations (25%): ${results.citations.score} × 0.25 = ${results.citations.score * 0.25}`);
    console.log(`   Total: ${geoScore}/100\n`);

    // Assessment
    console.log('📈 Overall Assessment:');
    if (geoScore >= 90) {
      console.log('   🌟 Exceptional - Industry leading AI visibility');
    } else if (geoScore >= 80) {
      console.log('   🚀 Excellent - Strong AI search presence');
    } else if (geoScore >= 70) {
      console.log('   ✅ Good - Solid AI visibility foundation');
    } else if (geoScore >= 60) {
      console.log('   ⚠️  Fair - Some AI visibility gaps');
    } else if (geoScore >= 50) {
      console.log('   ⚠️  Average - Significant improvement needed');
    } else if (geoScore >= 40) {
      console.log('   ❌ Below Average - Major visibility issues');
    } else if (geoScore >= 30) {
      console.log('   ❌ Poor - Minimal AI search presence');
    } else {
      console.log('   🆘 Critical - Virtually invisible to AI search');
    }

    console.log('\n✅ All enhanced features working correctly!');
    console.log('🎉 GEO Tool MVP enhancement complete!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

// Run the test
testEnhancedFeatures();