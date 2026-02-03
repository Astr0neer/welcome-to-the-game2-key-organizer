import React, { useState, useEffect } from 'react';

export default function GameIIKeyOrganizer() {
  // State management
  const [inputText, setInputText] = useState('');
  const [keys, setKeys] = useState(Array(8).fill(''));
  const [wikiAssignments, setWikiAssignments] = useState(Array(8).fill(1));
  const [compiledOutput, setCompiledOutput] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  // Effect: When textarea changes, split text into keys
  useEffect(() => {
    if (inputText && inputText.trim()) {
      const cleanText = inputText.replace(/\s/g, ''); // Remove all whitespace
      const keyArray = [];
      
      for (let i = 0; i < 8; i++) {
        const start = i * 12;
        const end = start + 12;
        keyArray.push(cleanText.substring(start, end));
      }
      
      setKeys(keyArray);
      // Reset Wiki assignments when new text is pasted
      setWikiAssignments(Array(8).fill(1));
    } else {
      // Clear keys when textarea is empty
      setKeys(Array(8).fill(''));
      setWikiAssignments(Array(8).fill(1));
    }
  }, [inputText]);

  // Effect: Compile output whenever keys change
  useEffect(() => {
    const compiled = keys.join('');
    setCompiledOutput(compiled);
  }, [keys]);

  // Calculate wiki counts
  const wikiCounts = {
    1: wikiAssignments.filter(w => w === 1).length,
    2: wikiAssignments.filter(w => w === 2).length,
    3: wikiAssignments.filter(w => w === 3).length,
  };

  // Handle key input change
  const handleKeyChange = (index, value) => {
    const newKeys = [...keys];
    newKeys[index] = value;
    setKeys(newKeys);
  };

  // Handle Wiki button click
  const handleWikiAssignment = (keyIndex, wikiNum) => {
    const newAssignments = [...wikiAssignments];
    newAssignments[keyIndex] = wikiNum;
    setWikiAssignments(newAssignments);
  };

  // Handle copy to clipboard
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(compiledOutput);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] p-8">
      <div className="max-w-4xl mx-auto bg-[#161b22] rounded-xl shadow-2xl p-8 border border-[#30363d]">
        {/* Header */}
        <h1 className="text-3xl font-bold text-white mb-8">
          Welcome to the Game II (WTTG2) Key Organizer
        </h1>

        {/* Compile/Export Section - NOW AT TOP */}
        <div className="bg-[#0d1117] border-2 border-purple-600/50 rounded-lg p-6 mb-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-bold text-lg">Compiled Output</h3>
              <p className="text-gray-500 text-xs mt-1">Final merged key string</p>
            </div>
            <button
              onClick={handleCopy}
              className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all transform hover:scale-105 ${
                copySuccess
                  ? 'bg-green-600 text-white'
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              {copySuccess ? '✓ Copied!' : 'Copy to Clipboard'}
            </button>
          </div>

          {/* Output Display */}
          <div className="bg-[#161b22] border border-[#30363d] rounded p-4 min-h-16 flex items-center">
            {compiledOutput ? (
              <div className="w-full">
                <div className="text-green-400 font-mono text-sm break-all">
                  {compiledOutput}
                </div>
                <div className="text-gray-500 text-xs mt-2">
                  Length: {compiledOutput.length} characters
                </div>
              </div>
            ) : (
              <div className="text-gray-500 text-sm italic">
                Add keys to generate compiled output...
              </div>
            )}
          </div>
        </div>

        {/* Wiki Counters */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[1, 2, 3].map(wiki => (
            <div key={wiki} className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 text-center">
              <div className="text-purple-400 font-bold text-lg">Wiki {wiki}</div>
              <div className="text-white text-2xl font-bold mt-2">{wikiCounts[wiki]}</div>
              <div className="text-gray-500 text-xs mt-1">keys assigned</div>
            </div>
          ))}
        </div>

        {/* Keys Section */}
        <div className="space-y-5 mb-10">
          {keys.map((key, index) => (
            <div
              key={index}
              className="group bg-[#0d1117] border border-[#30363d] rounded-lg p-5 hover:border-[#444c56] transition-all"
            >
              {/* Key Row */}
              <div className="flex items-center gap-4 mb-3">
                {/* Key Label */}
                <div className="w-20 font-semibold text-gray-400 text-sm">
                  Key {index + 1}
                </div>

                {/* Input Field */}
                <input
                  type="text"
                  value={key}
                  onChange={(e) => handleKeyChange(index, e.target.value)}
                  maxLength="12"
                  className={`flex-1 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 transition-all font-mono text-sm bg-[#161b22] text-white border-2 ${
                    key && key.length > 0
                      ? 'border-green-500 focus:border-green-400 focus:ring-green-500/50'
                      : 'border-gray-600 focus:border-purple-500 focus:ring-purple-500/50'
                  }`}
                  placeholder="12 characters"
                />

                {/* Wiki Selection Buttons */}
                <div className="flex gap-2">
                  {[1, 2, 3].map(wikiNum => (
                    <button
                      key={wikiNum}
                      onClick={() => handleWikiAssignment(index, wikiNum)}
                      className={`w-10 h-10 rounded-lg font-bold text-sm transition-all transform hover:scale-105 ${
                        wikiAssignments[index] === wikiNum
                          ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/50'
                          : 'bg-[#30363d] text-gray-400 hover:bg-[#444c56]'
                      }`}
                    >
                      {wikiNum}
                    </button>
                  ))}
                </div>
              </div>

              {/* Key Preview - shows below input if key exists */}
              {key && (
                <div className="ml-24 text-xs text-green-400 font-mono tracking-wider opacity-75">
                  {key}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Summary Section */}
        {keys.some(k => k) && (
          <div className="mt-10 p-4 bg-[#0d1117] border border-[#30363d] rounded-lg mb-8">
            <div className="text-gray-400 text-xs font-semibold mb-3">Keys by Wiki:</div>
            <div className="space-y-2">
              {[1, 2, 3].map(wiki => {
                const wikiKeys = keys
                  .map((key, idx) => ({ key, idx, wiki: wikiAssignments[idx] }))
                  .filter(item => item.wiki === wiki && item.key);
                
                return (
                  <div key={wiki} className="text-green-400 text-xs font-mono">
                    <span className="text-purple-400 font-bold">Wiki {wiki}:</span>{' '}
                    {wikiKeys.length > 0 ? wikiKeys.map(k => k.key).join(' | ') : '(no keys)'}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Input Textarea - NOW AT BOTTOM */}
        <div className="mt-10">
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Paste Long Key String (will auto-distribute to keys):
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste your long key string here (will be split into 8 keys of 12 characters each)..."
            className="w-full h-28 p-4 border-2 border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 bg-[#0d1117] text-white placeholder-gray-500 font-mono text-sm resize-none transition-all"
          />
        </div>
      </div>
    </div>
  );
}

