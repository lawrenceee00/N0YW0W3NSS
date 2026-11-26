import { useState, useCallback } from 'react';
import { profileData } from '../data/profile';

export function useCvDownload() {
  const [isChecking, setIsChecking] = useState(false);
  const [missingCvModalOpen, setMissingCvModalOpen] = useState(false);

  const handleDownloadCv = useCallback(async () => {
    setIsChecking(true);
    try {
      const response = await fetch(profileData.cvPath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.toLowerCase().includes('application/pdf')) {
        const link = document.createElement('a');
        link.href = profileData.cvPath;
        link.download = profileData.cvFilename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        setMissingCvModalOpen(true);
      }
    } catch {
      setMissingCvModalOpen(true);
    } finally {
      setIsChecking(false);
    }
  }, []);

  const closeMissingCvModal = useCallback(() => {
    setMissingCvModalOpen(false);
  }, []);

  return {
    isChecking,
    missingCvModalOpen,
    handleDownloadCv,
    closeMissingCvModal,
  };
}
