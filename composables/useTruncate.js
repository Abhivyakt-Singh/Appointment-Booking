export const truncateSentence = (sentence, charLimit) => {
  if (sentence.length > charLimit) {
    return sentence.slice(0, charLimit) + '...';
  } else {
    return sentence;
  }
};