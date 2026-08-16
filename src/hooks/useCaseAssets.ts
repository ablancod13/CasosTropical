import { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { firestore } from '../lib/firebase';
import { CaseAssetOverride } from '../types';

export const assetOverrideId = (caseId: string, stageId: number, slotIndex: number) =>
  `${caseId}__${stageId}__${slotIndex}`;

export const useCaseAssets = (caseId: string) => {
  const [assets, setAssets] = useState<CaseAssetOverride[]>([]);

  useEffect(() => {
    if (!firestore) {
      setAssets([]);
      return;
    }
    const assetsQuery = query(collection(firestore, 'caseAssets'), where('caseId', '==', caseId));
    return onSnapshot(assetsQuery, (snapshot) => {
      setAssets(snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      })) as CaseAssetOverride[]);
    });
  }, [caseId]);

  const bySlot = useMemo(() => new Map(
    assets.map((asset) => [assetOverrideId(asset.caseId, asset.stageId, asset.slotIndex), asset]),
  ), [assets]);

  return {
    assets,
    resolveAsset: (stageId: number, slotIndex: number) =>
      bySlot.get(assetOverrideId(caseId, stageId, slotIndex)),
  };
};
