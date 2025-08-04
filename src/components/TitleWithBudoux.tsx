import React, { useMemo } from 'react';
import { loadDefaultJapaneseParser } from 'budoux';

interface TitleWithBudouxProps {
  text: string;
  className?: string;
}

const TitleWithBudoux: React.FC<TitleWithBudouxProps> = ({ text, className }) => {
  const parser = useMemo(() => loadDefaultJapaneseParser(), []);
  
  const processedText = useMemo(() => {
    // BudouXで文章を分割
    const chunks = parser.parse(text);
    
    // 極端に短い分割（2文字以下）のみを結合
    const processedChunks: string[] = [];
    let i = 0;
    
    while (i < chunks.length) {
      let currentChunk = chunks[i];
      
      // 次のチャンクが2文字以下、または句読点のみの場合は結合
      while (i + 1 < chunks.length && 
             (chunks[i + 1].length <= 2 || /^[、。，．]+$/.test(chunks[i + 1]))) {
        currentChunk += chunks[i + 1];
        i++;
      }
      
      processedChunks.push(currentChunk);
      i++;
    }
    
    // BudouXの改行位置を活かしてwbrタグを挿入
    return processedChunks.map((chunk, index) => (
      <React.Fragment key={index}>
        <span style={{ wordBreak: 'keep-all' }}>{chunk}</span>
        {index < processedChunks.length - 1 && <wbr />}
      </React.Fragment>
    ));
  }, [text, parser]);
  
  return <span className={className} style={{ wordWrap: 'break-word' }}>{processedText}</span>;
};

export default TitleWithBudoux;