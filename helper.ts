export const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const formatTime = (timeInSeconds: number): string => {
  if (timeInSeconds < 60) {
    // Display seconds if less than 1 minute
    return `${timeInSeconds.toFixed(0)}s`;
  } else if (timeInSeconds < 3600) {
    // Display minutes and seconds if less than 1 hour
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}m ${seconds}s`;
  } else {
    // Display hours and minutes if greater than 1 hour
    const hours = (timeInSeconds / 3600).toFixed(1);
    return `${hours}h`;
  }
};
