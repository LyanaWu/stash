'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Experience } from './types';
import { loadExperiences, saveExperience, deleteExperience as removeExp } from './store';

export function useExperiences() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setExperiences(loadExperiences());
    setLoaded(true);
  }, []);

  const refresh = useCallback(() => {
    setExperiences(loadExperiences());
  }, []);

  const add = useCallback((exp: Experience) => {
    saveExperience(exp);
    refresh();
  }, [refresh]);

  const update = useCallback((exp: Experience) => {
    saveExperience(exp);
    refresh();
  }, [refresh]);

  const remove = useCallback((id: string) => {
    removeExp(id);
    refresh();
  }, [refresh]);

  return { experiences, loaded, add, update, remove };
}
