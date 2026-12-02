import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Soroban } from '../soroban/Soroban';

// SVG Cloud Component
function Cloud({ width = 200, height = 100 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 200 100" fill="none">
      <path
        d="M 170 60 C 170 48 160 38 148 38 C 146 28 137 20 126 20 C 112 20 100 28 96 40 C 86 40 78 48 78 58 C 78 68 86 76 96 76 L 164 76 C 170 76 170 68 170 60 Z"
        fill="#E8F4F8"
        stroke="#B0D4E8"
        strokeWidth="2"
      />
      <path
        d="M 100 50 C 100 42 94 36 86 36 C 84 30 78 26 71 26 C 62 26 54 32 52 40 C 46 40 40 46 40 53 C 40 60 46 66 52 66 L 94 66 C 98 66 100 62 100 58 Z"
        fill="#F0F8FC"
        stroke="#B0D4E8"
        strokeWidth="2"
      />
    </svg>
  );
}

interface AnzanTrainingProps {
  onBack: () => void;
  onComplete: (time: number) => void;
  digitMode?: 2 | 4;
}

function generateTwoDigitAddend(): number {
  // Generate smaller 2-digit numbers (10-49) to keep sums within 2 digits
  return Math.floor(Math.random() * 40) + 10; // 10-49
}

function generateFourDigitAddend(): number {
  // Generate 4-digit numbers (1000-4999) to keep sums manageable
  return Math.floor(Math.random() * 4000) + 1000; // 1000-4999
}

export function AnzanTraining({ onBack, onComplete, digitMode = 2 }: AnzanTrainingProps) {
  const totalProblems = 10;
  const generateAddend = digitMode === 4 ? generateFourDigitAddend : generateTwoDigitAddend;
  const initialRodCount = digitMode === 4 ? 4 : 2;

  const [currentSum, setCurrentSum] = useState(0);
  const [currentAddend, setCurrentAddend] = useState(() =>
    digitMode === 4 ? generateFourDigitAddend() : generateTwoDigitAddend()
  );
  const [rodCount, setRodCount] = useState(initialRodCount);
  const [displaySum, setDisplaySum] = useState<number | null>(null);
  const [sorobanValue, setSorobanValue] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [problemCount, setProblemCount] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [isFirstAddend, setIsFirstAddend] = useState(true);
  const [showRunningTotal, setShowRunningTotal] = useState(false);
  const [beadsBlurred, setBeadsBlurred] = useState(false);
  const [focusing, setFocusing] = useState(false); // Spotlight moment
  const [showNewAddend, setShowNewAddend] = useState(false);

  // Start timer on mount
  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  const handleGo = () => {
    if (isFirstAddend) {
      // Check if they entered the first addend correctly
      const correct = sorobanValue === currentAddend;
      setIsCorrect(correct);
      setShowFeedback(true);

      if (correct) {
        // Phase 1: Focus/spotlight moment (2 seconds with green glow + darkened screen)
        setFocusing(true);
        setIsFirstAddend(false); // Mark that we're past first addend
        setShowNewAddend(false); // Hide the old number immediately

        setTimeout(() => {
          // Phase 2: Fade background back + slowly blur the beads (simultaneously)
          setFocusing(false); // Background fades back
          setBeadsBlurred(true); // Beads start blurring (1.5s transition)

          setTimeout(() => {
            // Phase 3: Show new addend (after blur completes)
            setShowNewAddend(true);

            setDisplaySum(currentAddend);
            setCurrentSum(currentAddend);
            const newAddend = generateAddend();
            setCurrentAddend(newAddend);

          // Expand soroban if sum will exceed current capacity
          const potentialSum = currentAddend + newAddend;
          if (potentialSum >= 10000) {
            setRodCount(5);
          } else if (potentialSum >= 1000) {
            setRodCount(4);
          } else if (potentialSum >= 100) {
            setRodCount(3);
          } else if (potentialSum >= 10) {
            setRodCount(2);
          } else {
            setRodCount(1);
          }

            setShowFeedback(false);
            setShowRunningTotal(false);
          }, 1500); // After blur completes
        }, 2000); // Focus/imprint phase

        // Green glow fades when background fades (at 2 seconds)
        setTimeout(() => {
          setShowFeedback(false);
        }, 2000);
      } else {
        // Show running total on error
        setShowRunningTotal(true);
        // Reset and try again
        setTimeout(() => {
          setResetKey(prev => prev + 1);
          setShowFeedback(false);
        }, 600);
      }
    } else {
      // Check if they did the addition correctly
      const expectedSum = currentSum + currentAddend;
      const correct = sorobanValue === expectedSum;
      setIsCorrect(correct);
      setShowFeedback(true);

      if (correct) {
        const newProblemCount = problemCount + 1;

        if (newProblemCount >= totalProblems) {
          // Challenge complete!
          const elapsedTime = Date.now() - (startTime || Date.now());
          setTimeout(() => {
            onComplete(elapsedTime);
          }, 400);
        } else {
          // Phase 1: Focus/spotlight moment
          setFocusing(true);
          // Hide the old number immediately
          setShowNewAddend(false);

          setTimeout(() => {
            // Phase 2: Fade background back + slowly blur the beads (simultaneously)
            setFocusing(false); // Background fades back
            setBeadsBlurred(true); // Beads start blurring (1.5s transition)

            setTimeout(() => {
              // Phase 3: Show new addend (after blur completes)
              setShowNewAddend(true);

              setDisplaySum(expectedSum);
              setCurrentSum(expectedSum);
              const newAddend = generateAddend();
              setCurrentAddend(newAddend);

            // Expand soroban if sum will exceed current capacity
            const potentialSum = expectedSum + newAddend;
            if (potentialSum >= 10000) {
              setRodCount(5);
            } else if (potentialSum >= 1000) {
              setRodCount(4);
            } else if (potentialSum >= 100) {
              setRodCount(3);
            } else if (potentialSum >= 10) {
              setRodCount(2);
            } else {
              setRodCount(1);
            }

              setProblemCount(newProblemCount);
              setShowFeedback(false);
              setShowRunningTotal(false);
            }, 1500); // After blur completes
          }, 2000); // Focus/imprint phase

          // Green glow fades when background fades (at 2 seconds)
          setTimeout(() => {
            setShowFeedback(false);
          }, 2000);
        }
      } else {
        // Show running total on error
        setShowRunningTotal(true);
        // Reset to current sum and try again
        setTimeout(() => {
          setResetKey(prev => prev + 1);
          setShowFeedback(false);
        }, 600);
      }
    }
  };

  const handleReset = () => {
    setResetKey(prev => prev + 1);
  };

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(135deg, #E8DCC8 0%, #D4C4A8 100%)',
        paddingTop: 'max(env(safe-area-inset-top), 20px)',
        paddingBottom: 'max(env(safe-area-inset-bottom), 20px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Darkening overlay during focus phase */}
      <motion.div
        animate={{ opacity: focusing ? 0.7 : 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'black',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          flexShrink: 0,
          position: 'relative',
          zIndex: 0,
        }}
      >
        {/* Back button */}
        <motion.button
          onClick={onBack}
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            border: 'none',
            background: '#FFF8E7',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          ←
        </motion.button>

        {/* Progress */}
        <div
          style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#2D1810',
          }}
        >
          {problemCount} / {totalProblems}
        </div>

        {/* Right spacer */}
        <div style={{ width: 48 }} />
      </div>

      {/* Problem display - two rows */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          minHeight: 0,
          gap: 8,
          position: 'relative',
          zIndex: 0,
        }}
      >
        {/* Container to center */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          {/* Current addend with + sign - hide during focus phase, show after */}
          {(isFirstAddend || showNewAddend) && !focusing && (
            <motion.div
              key={`addend-${currentAddend}-${isFirstAddend}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                fontSize: 48,
                fontWeight: 'bold',
                color: '#2D1810',
                minHeight: 60,
                fontFamily: 'monospace',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {!isFirstAddend && <span>+</span>}
              <span>{currentAddend}</span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Soroban area */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          padding: '0 20px',
          flexShrink: 0,
          userSelect: 'none',
          WebkitUserSelect: 'none',
          WebkitTouchCallout: 'none',
          position: 'relative',
          zIndex: focusing ? 2 : 0, // Bring soroban forward during focus
        }}
      >
        {/* Soroban with conditional bead blur and extended glow */}
        <div
          style={{
            transition: beadsBlurred ? 'filter 1.5s ease' : 'filter 0.15s ease',
            filter: beadsBlurred
              ? 'blur(8px) opacity(0.3)'
              : (showFeedback && isCorrect)
              ? 'drop-shadow(0 0 30px rgba(76, 175, 80, 1)) brightness(1.1)'
              : showFeedback
              ? 'drop-shadow(0 0 20px rgba(244, 67, 54, 0.8))'
              : 'none',
          }}
        >
          <Soroban
            key={`${resetKey}-${isFirstAddend ? 0 : currentSum}`}
            rodCount={rodCount}
            initialValue={beadsBlurred ? sorobanValue : 0}
            onValueChange={(val) => {
              setSorobanValue(val);
              // Clear blur when user starts interacting
              if (beadsBlurred && val !== sorobanValue) {
                setBeadsBlurred(false);
              }
            }}
            sizeConfig={{
              beadSize: 42,
              beadSpacing: 7,
              rodWidth: 60,
              framepadding: 14,
            }}
            showValue={showRunningTotal}
          />
        </div>
      </div>

      {/* Bottom control bar */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          padding: '16px 20px',
          flexShrink: 0,
          position: 'relative',
          zIndex: 0,
        }}
      >
        {/* GO button */}
        <motion.button
          onClick={handleGo}
          disabled={showFeedback}
          style={{
            flex: 7,
            height: 56,
            borderRadius: 12,
            background: showFeedback
              ? '#BDBDBD'
              : 'linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)',
            color: 'white',
            border: 'none',
            fontSize: 20,
            fontWeight: 'bold',
            cursor: showFeedback ? 'not-allowed' : 'pointer',
            boxShadow: showFeedback ? 'none' : '0 4px 12px rgba(76,175,80,0.4)',
          }}
          whileHover={showFeedback ? {} : { scale: 1.02 }}
          whileTap={showFeedback ? {} : { scale: 0.98 }}
        >
          GO ➤
        </motion.button>

        {/* Reset button */}
        <motion.button
          onClick={handleReset}
          disabled={showFeedback}
          style={{
            flex: 3,
            height: 56,
            borderRadius: 12,
            background: showFeedback ? '#E0E0E0' : '#FFF8E7',
            color: '#5D4632',
            border: '2px solid #D4C4A8',
            fontSize: 16,
            fontWeight: 'bold',
            cursor: showFeedback ? 'not-allowed' : 'pointer',
            boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
          }}
          whileHover={showFeedback ? {} : { scale: 1.02 }}
          whileTap={showFeedback ? {} : { scale: 0.98 }}
        >
          ↻
        </motion.button>
      </div>
    </div>
  );
}
