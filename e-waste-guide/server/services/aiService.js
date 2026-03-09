const OpenAI = require('openai');

/**
 * Get OpenAI client (lazy initialization)
 */
function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

/**
 * System prompt for AI analysis
 * Instructs the AI to return structured JSON for e-waste disposal
 */
const SYSTEM_PROMPT = `You are an environmental safety assistant specializing in electronic waste disposal.

Given a device description, analyze it and return a structured JSON response with:
- deviceType: string (e.g., "Laptop", "Smartphone", "CRT Monitor")
- riskLevel: "Low" | "Medium" | "High"
- hazards: array of strings (e.g., ["Lithium-ion battery", "Lead in solder", "Mercury in display"])
- disposalSteps: array of detailed step-by-step instructions
- environmentalImpact: object with:
  - CO2_saved_kg: number (estimated CO2 emissions saved by proper recycling)
  - materials_recovered: array of strings (e.g., ["Gold", "Copper", "Aluminum"])
  - impact_message: string (brief environmental benefit message)

Guidelines:
1. Be concise and practical
2. Prioritize safety in disposal steps
3. Identify all potential hazards
4. Provide realistic environmental impact estimates
5. Return ONLY valid JSON with no additional text

Example output format:
{
  "deviceType": "Laptop",
  "riskLevel": "High",
  "hazards": ["Lithium-ion battery (fire risk)", "Lead in circuit boards"],
  "disposalSteps": [
    "Power off the device completely",
    "Remove the battery if possible (use proper tools)",
    "Wrap battery separately in non-conductive material",
    "Take to certified e-waste recycling center",
    "Do not dispose in regular trash"
  ],
  "environmentalImpact": {
    "CO2_saved_kg": 12.5,
    "materials_recovered": ["Copper", "Aluminum", "Gold", "Rare earth elements"],
    "impact_message": "Recycling this laptop can save 12.5kg of CO2 and recover valuable materials"
  }
}`;

/**
 * Analyze device using OpenAI API
 * @param {string} deviceDescription - User's description of the device
 * @returns {Promise<Object>} Structured analysis result
 */
async function analyzeDevice(deviceDescription) {
  try {
    const openai = getOpenAIClient();
    
    if (!openai) {
      console.log('ℹ️  OpenAI API not configured - using built-in analysis');
      return getFallbackAnalysis(deviceDescription);
    }

    console.log('🤖 Calling OpenAI API...');

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT
        },
        {
          role: 'user',
          content: deviceDescription
        }
      ],
      temperature: 0.7,
      max_tokens: 1000,
      response_format: { type: 'json_object' }
    });

    const content = completion.choices[0].message.content;
    console.log('✅ OpenAI response received');

    // Parse and validate response
    const analysis = JSON.parse(content);

    // Ensure all required fields are present
    if (!analysis.deviceType || !analysis.riskLevel || !analysis.hazards || !analysis.disposalSteps) {
      throw new Error('Invalid AI response structure');
    }

    return analysis;

  } catch (error) {
    console.error('AI Service Error:', error.message);
    console.log('ℹ️  Using fallback analysis (AI API unavailable)');
    
    // Return intelligent fallback based on device description
    return getFallbackAnalysis(deviceDescription);
  }
}

/**
 * Provide intelligent fallback analysis without AI
 * @param {string} deviceDescription - Device description
 * @returns {Object} Analysis result
 */
function getFallbackAnalysis(deviceDescription) {
  const desc = deviceDescription.toLowerCase();
  
  // Common device patterns
  if (desc.includes('phone') || desc.includes('mobile') || desc.includes('iphone') || desc.includes('android')) {
    return {
      deviceType: 'Smartphone',
      riskLevel: 'High',
      hazards: [
        'Lithium-ion battery (fire/explosion risk)',
        'Lead in solder and circuit boards',
        'Toxic flame retardants in plastics',
        'Rare earth elements'
      ],
      disposalSteps: [
        'Power off the device and remove SIM card',
        'Remove battery if it\'s removable (use caution)',
        'Delete all personal data (factory reset before removing)',
        'Take to a certified e-waste recycling center',
        'Many retailers offer free phone recycling programs',
        'Never throw in regular trash - batteries can cause fires'
      ],
      environmentalImpact: {
        CO2_saved_kg: 8.5,
        materials_recovered: ['Gold', 'Silver', 'Copper', 'Palladium', 'Rare earth elements'],
        impact_message: 'Recycling this smartphone recovers precious metals and prevents 8.5kg of CO2 emissions'
      }
    };
  }
  
  if (desc.includes('laptop') || desc.includes('notebook') || desc.includes('macbook')) {
    return {
      deviceType: 'Laptop',
      riskLevel: 'High',
      hazards: [
        'Lithium-ion battery (fire hazard)',
        'Lead and mercury in components',
        'Cadmium in older batteries',
        'Beryllium in copper alloys'
      ],
      disposalSteps: [
        'Back up important data to external storage',
        'Factory reset and wipe all personal information',
        'Remove battery if possible (consult manual)',
        'Tape battery terminals with non-conductive tape',
        'Find a certified e-waste recycling facility',
        'Some manufacturers offer trade-in or recycling programs'
      ],
      environmentalImpact: {
        CO2_saved_kg: 15.3,
        materials_recovered: ['Aluminum', 'Copper', 'Gold', 'Silver', 'Rare earth elements'],
        impact_message: 'Proper laptop recycling saves 15.3kg of CO2 and recovers valuable materials worth recycling'
      }
    };
  }
  
  if (desc.includes('tablet') || desc.includes('ipad')) {
    return {
      deviceType: 'Tablet',
      riskLevel: 'High',
      hazards: [
        'Lithium-polymer battery (fire risk)',
        'Lead in display and circuit boards',
        'Toxic adhesives and coatings'
      ],
      disposalSteps: [
        'Perform full factory reset to erase data',
        'Power down completely',
        'Do not attempt to remove the battery (usually sealed)',
        'Take to authorized e-waste recycler',
        'Check manufacturer recycling programs (Apple, Samsung, etc.)'
      ],
      environmentalImpact: {
        CO2_saved_kg: 10.2,
        materials_recovered: ['Aluminum', 'Copper', 'Gold', 'Lithium'],
        impact_message: 'Recycling this tablet prevents 10.2kg of CO2 emissions and recovers valuable materials'
      }
    };
  }
  
  if (desc.includes('monitor') || desc.includes('screen') || desc.includes('display')) {
    return {
      deviceType: 'Monitor/Display',
      riskLevel: desc.includes('crt') || desc.includes('tube') ? 'High' : 'Medium',
      hazards: desc.includes('crt') || desc.includes('tube') ? [
        'Lead in CRT glass (up to 2kg)',
        'Mercury in backlighting',
        'Phosphor coating contains heavy metals',
        'High voltage capacitors'
      ] : [
        'Mercury in LED/LCD backlighting',
        'Lead in circuit boards',
        'Cadmium in some displays'
      ],
      disposalSteps: [
        'Disconnect all cables safely',
        'Handle CRT monitors with extreme care - contain lead',
        'Do not break or puncture the screen',
        'Take to specialized e-waste facility (required for CRTs)',
        'Never dispose in regular trash - legally prohibited in most areas',
        'Some retailers accept old monitors for recycling'
      ],
      environmentalImpact: {
        CO2_saved_kg: desc.includes('crt') ? 20.0 : 12.0,
        materials_recovered: ['Copper', 'Aluminum', 'Plastics', 'Glass'],
        impact_message: `Proper disposal prevents toxic materials from contaminating soil and water, saving ${desc.includes('crt') ? '20kg' : '12kg'} of CO2`
      }
    };
  }
  
  if (desc.includes('battery') || desc.includes('batteries')) {
    return {
      deviceType: 'Battery',
      riskLevel: 'High',
      hazards: [
        'Lithium-ion batteries can explode or catch fire',
        'Corrosive electrolytes',
        'Heavy metals (mercury, cadmium, lead)',
        'Toxic chemicals'
      ],
      disposalSteps: [
        'Never throw batteries in regular trash',
        'Tape terminals with non-conductive tape to prevent short circuits',
        'Store in cool, dry place until disposal',
        'Take to battery recycling drop-off (hardware stores, electronics retailers)',
        'Keep damaged/swollen batteries away from heat and flammable materials',
        'Many stores (Home Depot, Best Buy) have free battery recycling'
      ],
      environmentalImpact: {
        CO2_saved_kg: 3.5,
        materials_recovered: ['Lithium', 'Cobalt', 'Nickel', 'Manganese'],
        impact_message: 'Battery recycling recovers critical materials and prevents soil contamination'
      }
    };
  }
  
  // Generic fallback
  return {
    deviceType: 'Electronic Device',
    riskLevel: 'Medium',
    hazards: [
      'Potentially hazardous materials',
      'Electronic components with heavy metals',
      'Possible battery components',
      'Toxic flame retardants in plastics'
    ],
    disposalSteps: [
      'Power off the device completely',
      'Remove batteries if possible and recycle separately',
      'Delete any personal data if applicable',
      'Store safely until you can take it to recycling',
      'Locate your nearest certified e-waste recycling center',
      'Never dispose in regular household trash'
    ],
    environmentalImpact: {
      CO2_saved_kg: 7.0,
      materials_recovered: ['Metals', 'Plastics', 'Copper', 'Aluminum'],
      impact_message: 'Proper e-waste recycling helps reduce pollution and conserves natural resources'
    }
  };
}

module.exports = {
  analyzeDevice
};
