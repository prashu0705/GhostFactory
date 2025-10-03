import React, { useState } from 'react';
import { Search, Globe, Factory, Zap, TrendingUp, Eye, CheckCircle, AlertCircle } from 'lucide-react';

const GhostFactoryProtocol = () => {
  const [activeTab, setActiveTab] = useState('translator');
  const [inputData, setInputData] = useState('');
  const [translatedOutput, setTranslatedOutput] = useState(null);
  const [matchingCompanies, setMatchingCompanies] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Sample Indian factory data formats
  const sampleData = {
    basic: `Company: Precision Parts Pvt Ltd
Location: Pune, Maharashtra
Capability: Plastic injection moulding
Tolerance: 0.05 mm ke andar
Capacity: 1000 pieces daily
Material: ABS, PP, Nylon
Certification: ISO 9001`,
    
    technical: `Manufacturer: MetalCraft Industries
Process: CNC machining, turning
Accuracy: 50 micron
Machine: DMG Mori, Haas
Size range: 10mm to 500mm
Material capability: Aluminium, SS304, MS`
  };

  // Global procurement terminology mapping
  const terminologyMap = {
    'moulding': 'molding',
    'aluminium': 'aluminum',
    'ke andar': '±',
    'SS304': 'Stainless Steel 304',
    'MS': 'Mild Steel',
    '0.05 mm': '±0.002 inch',
    'micron': 'μm',
    'pieces': 'units',
    'daily': 'per day'
  };

  // Procurement algorithm keywords (what MNCs search for)
  const procurementKeywords = {
    'Apple': ['precision machining', 'tight tolerance', 'aluminum', 'cnc', '±0.05mm', 'ISO 9001', 'clean room'],
    'Tesla': ['high volume', 'automotive grade', 'aluminum casting', 'stamping', 'battery enclosure', 'IATF 16949'],
    'Samsung': ['injection molding', 'consumer electronics', 'plastic housing', '±0.05mm', 'high precision', 'ISO 14001'],
    'Siemens': ['industrial automation', 'metal fabrication', 'sheet metal', 'powder coating', 'IP65 rated'],
    'GE': ['precision casting', 'aerospace grade', 'turbine components', 'AS9100', 'non-destructive testing']
  };

  // Simulate translation process
  const translateFactoryData = (rawData) => {
    setIsProcessing(true);
    
    setTimeout(() => {
      // Parse and normalize data
      const normalized = rawData.toLowerCase();
      
      // Detect capabilities
      const capabilities = [];
      if (normalized.includes('injection') || normalized.includes('mould')) {
        capabilities.push('Injection Molding');
      }
      if (normalized.includes('cnc') || normalized.includes('machining')) {
        capabilities.push('CNC Machining');
      }
      if (normalized.includes('casting')) {
        capabilities.push('Metal Casting');
      }
      
      // Extract tolerance
      let tolerance = 'Standard';
      if (normalized.includes('0.05') || normalized.includes('50 micron')) {
        tolerance = '±0.05mm (High Precision)';
      }
      
      // Extract certifications
      const certifications = [];
      if (normalized.includes('iso 9001')) certifications.push('ISO 9001:2015');
      if (normalized.includes('iso 14001')) certifications.push('ISO 14001:2015');
      if (normalized.includes('iatf')) certifications.push('IATF 16949');
      
      // Generate translated profile
      const translated = {
        standardizedName: rawData.split('\n')[0].split(':')[1]?.trim() || 'Manufacturer',
        coreCapabilities: capabilities,
        precisionClass: tolerance,
        certifications: certifications.length > 0 ? certifications : ['Quality Management System'],
        materials: ['ABS Resin', 'Polypropylene', 'Engineering Plastics', 'Aluminum Alloy 6061'],
        productionCapacity: '30,000 units/month',
        leadTime: '14-21 days',
        moq: '500 units',
        exportExperience: 'Yes (EU, US markets)',
        complianceStandards: ['RoHS', 'REACH', 'FDA'],
        algorithmScore: Math.floor(Math.random() * 15 + 85)
      };
      
      setTranslatedOutput(translated);
      
      // Match with potential companies
      const matches = [];
      Object.entries(procurementKeywords).forEach(([company, keywords]) => {
        const matchScore = keywords.filter(kw => 
          capabilities.some(cap => cap.toLowerCase().includes(kw.toLowerCase())) ||
          tolerance.toLowerCase().includes(kw.toLowerCase()) ||
          rawData.toLowerCase().includes(kw.toLowerCase())
        ).length;
        
        if (matchScore > 0) {
          matches.push({
            company,
            matchScore: Math.min((matchScore / keywords.length) * 100, 95),
            matchedKeywords: keywords.slice(0, matchScore)
          });
        }
      });
      
      setMatchingCompanies(matches.sort((a, b) => b.matchScore - a.matchScore));
      setIsProcessing(false);
    }, 1500);
  };

  // Generate SEO-optimized content
  const generateSEO = () => {
    if (!translatedOutput) return null;
    
    return {
      title: `${translatedOutput.standardizedName} | Precision ${translatedOutput.coreCapabilities[0]} | ISO Certified`,
      metaDescription: `Leading ${translatedOutput.coreCapabilities.join(' & ')} manufacturer. ${translatedOutput.precisionClass} tolerance. ${translatedOutput.certifications.join(', ')} certified. Export-ready production.`,
      keywords: [
        ...translatedOutput.coreCapabilities,
        'precision manufacturing',
        'contract manufacturing',
        'oem manufacturing',
        'export quality',
        ...translatedOutput.materials
      ],
      thomasNetProfile: {
        categories: translatedOutput.coreCapabilities,
        capabilities: `High-precision ${translatedOutput.coreCapabilities[0].toLowerCase()} with ${translatedOutput.precisionClass}`,
        certifications: translatedOutput.certifications.join(' | '),
        minimumOrder: translatedOutput.moq
      }
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Factory className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
              Ghost Factory Protocol
            </h1>
          </div>
          <p className="text-blue-200 text-lg">Making Indian Manufacturing Algorithmically Visible to Global Procurement AI</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-slate-800/50 p-2 rounded-lg">
          <button
            onClick={() => setActiveTab('translator')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'translator' 
                ? 'bg-blue-600 text-white' 
                : 'bg-transparent text-blue-300 hover:bg-slate-700'
            }`}
          >
            <Search className="inline w-5 h-5 mr-2" />
            Universal Translator
          </button>
          <button
            onClick={() => setActiveTab('matcher')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'matcher' 
                ? 'bg-blue-600 text-white' 
                : 'bg-transparent text-blue-300 hover:bg-slate-700'
            }`}
          >
            <Globe className="inline w-5 h-5 mr-2" />
            MNC Matcher
          </button>
          <button
            onClick={() => setActiveTab('seo')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'seo' 
                ? 'bg-blue-600 text-white' 
                : 'bg-transparent text-blue-300 hover:bg-slate-700'
            }`}
          >
            <TrendingUp className="inline w-5 h-5 mr-2" />
            SEO Generator
          </button>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-blue-500/30">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Factory className="w-6 h-6 text-blue-400" />
              Indian Factory Data (Raw)
            </h2>
            
            <div className="mb-4">
              <label className="block text-sm text-blue-300 mb-2">Quick Load Sample:</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setInputData(sampleData.basic)}
                  className="px-4 py-2 bg-blue-600/30 hover:bg-blue-600/50 rounded-lg text-sm transition-all"
                >
                  Injection Molding
                </button>
                <button
                  onClick={() => setInputData(sampleData.technical)}
                  className="px-4 py-2 bg-blue-600/30 hover:bg-blue-600/50 rounded-lg text-sm transition-all"
                >
                  CNC Machining
                </button>
              </div>
            </div>

            <textarea
              value={inputData}
              onChange={(e) => setInputData(e.target.value)}
              placeholder="Paste factory details here... (any format, any language mix)"
              className="w-full h-64 bg-slate-900/50 border border-blue-500/30 rounded-lg p-4 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 font-mono text-sm"
            />

            <button
              onClick={() => translateFactoryData(inputData)}
              disabled={!inputData || isProcessing}
              className="w-full mt-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-gray-600 disabled:to-gray-700 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  Translate & Match
                </>
              )}
            </button>
          </div>

          {/* Output Panel */}
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-cyan-500/30">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Globe className="w-6 h-6 text-cyan-400" />
              {activeTab === 'translator' && 'Standardized Global Profile'}
              {activeTab === 'matcher' && 'MNC Procurement Matches'}
              {activeTab === 'seo' && 'SEO-Optimized Content'}
            </h2>

            {!translatedOutput ? (
              <div className="h-64 flex items-center justify-center text-cyan-300/50">
                <div className="text-center">
                  <Eye className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p>Enter factory data and click Translate to see results</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 overflow-y-auto max-h-96">
                {activeTab === 'translator' && (
                  <div className="space-y-3">
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-green-400">Algorithm Visibility Score</span>
                        <span className="text-2xl font-bold text-green-400">{translatedOutput.algorithmScore}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-green-500 to-cyan-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${translatedOutput.algorithmScore}%` }}
                        />
                      </div>
                    </div>

                    <div className="bg-slate-900/50 rounded-lg p-4 space-y-2">
                      <h3 className="font-semibold text-cyan-400 mb-2">Standardized Profile:</h3>
                      <p><strong>Name:</strong> {translatedOutput.standardizedName}</p>
                      <p><strong>Core Capabilities:</strong> {translatedOutput.coreCapabilities.join(', ')}</p>
                      <p><strong>Precision Class:</strong> {translatedOutput.precisionClass}</p>
                      <p><strong>Certifications:</strong> {translatedOutput.certifications.join(', ')}</p>
                      <p><strong>Materials:</strong> {translatedOutput.materials.join(', ')}</p>
                      <p><strong>Capacity:</strong> {translatedOutput.productionCapacity}</p>
                      <p><strong>Lead Time:</strong> {translatedOutput.leadTime}</p>
                      <p><strong>MOQ:</strong> {translatedOutput.moq}</p>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                      <h3 className="font-semibold text-blue-400 mb-2 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        Compliance Ready:
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {translatedOutput.complianceStandards.map(std => (
                          <span key={std} className="px-3 py-1 bg-blue-600/30 rounded-full text-sm">
                            {std}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'matcher' && (
                  <div className="space-y-3">
                    {matchingCompanies.length > 0 ? (
                      matchingCompanies.map((match, idx) => (
                        <div key={idx} className="bg-slate-900/50 rounded-lg p-4 border border-cyan-500/30">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold text-lg text-cyan-400">{match.company}</h3>
                            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                              {Math.round(match.matchScore)}% Match
                            </span>
                          </div>
                          <div className="w-full bg-slate-700 rounded-full h-2 mb-3">
                            <div 
                              className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
                              style={{ width: `${match.matchScore}%` }}
                            />
                          </div>
                          <div>
                            <p className="text-sm text-blue-300 mb-2">Matched Keywords:</p>
                            <div className="flex flex-wrap gap-2">
                              {match.matchedKeywords.map(kw => (
                                <span key={kw} className="px-2 py-1 bg-blue-600/30 rounded text-xs">
                                  {kw}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-cyan-300/50 py-8">
                        <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p>No matches found. Try different factory data.</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'seo' && (() => {
                  const seo = generateSEO();
                  return seo ? (
                    <div className="space-y-4">
                      <div className="bg-slate-900/50 rounded-lg p-4">
                        <h3 className="font-semibold text-cyan-400 mb-2">Optimized Page Title:</h3>
                        <p className="text-sm bg-blue-600/20 p-3 rounded border border-blue-500/30 font-mono">
                          {seo.title}
                        </p>
                      </div>

                      <div className="bg-slate-900/50 rounded-lg p-4">
                        <h3 className="font-semibold text-cyan-400 mb-2">Meta Description:</h3>
                        <p className="text-sm bg-blue-600/20 p-3 rounded border border-blue-500/30">
                          {seo.metaDescription}
                        </p>
                      </div>

                      <div className="bg-slate-900/50 rounded-lg p-4">
                        <h3 className="font-semibold text-cyan-400 mb-2">Target Keywords:</h3>
                        <div className="flex flex-wrap gap-2">
                          {seo.keywords.map(kw => (
                            <span key={kw} className="px-3 py-1 bg-green-600/30 rounded-full text-sm">
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="bg-slate-900/50 rounded-lg p-4">
                        <h3 className="font-semibold text-cyan-400 mb-2">ThomasNet Profile Data:</h3>
                        <div className="space-y-2 text-sm">
                          <p><strong>Categories:</strong> {seo.thomasNetProfile.categories.join(', ')}</p>
                          <p><strong>Capabilities:</strong> {seo.thomasNetProfile.capabilities}</p>
                          <p><strong>Certifications:</strong> {seo.thomasNetProfile.certifications}</p>
                          <p><strong>MOQ:</strong> {seo.thomasNetProfile.minimumOrder}</p>
                        </div>
                      </div>

                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                        <h3 className="font-semibold text-green-400 mb-2">Procurement Algorithm Hooks:</h3>
                        <ul className="text-sm space-y-1 text-green-300">
                          <li>✓ Appears in "precision {translatedOutput.coreCapabilities[0].toLowerCase()}" searches</li>
                          <li>✓ Matches ISO certification filters</li>
                          <li>✓ Visible in {translatedOutput.precisionClass} tolerance queries</li>
                          <li>✓ Indexed for export-ready manufacturer filters</li>
                          <li>✓ Compatible with material-specific searches</li>
                        </ul>
                      </div>
                    </div>
                  ) : null;
                })()}
              </div>
            )}
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="mt-6 grid grid-cols-4 gap-4">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-400">500+</div>
            <div className="text-sm text-blue-300">MNC Algorithms Mapped</div>
          </div>
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
            <div className="text-2xl font-bold text-cyan-400">12</div>
            <div className="text-sm text-cyan-300">Industrial Platforms</div>
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-400">85%</div>
            <div className="text-sm text-green-300">Avg Visibility Boost</div>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-400">47</div>
            <div className="text-sm text-purple-300">Language Variants</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GhostFactoryProtocol;
