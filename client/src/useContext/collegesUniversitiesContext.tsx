import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { useSearchParams } from "react-router-dom";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer";
import buildLayerDefinitionExpression, {
  type LayerFilters,
} from "../utils/buildLayerDefinitionExpression";
import { parseFilters, serializeFilters } from "../utils/filterSearchParams";

export type AreaInstitution = {
  uniId: number;
  name: string;
  address: string;
  city: string;
  state: string;
  website?: string;
};

export type AreaResults = {
  institutions: AreaInstitution[];
  total: number;
};

interface CollegesUniversitiesContextType {
  collegesLayerRef: RefObject<FeatureLayer | null>;
  filters: LayerFilters;
  setFilter: (partial: Partial<LayerFilters>) => void;
  markLayerReady: () => void;
  areaResults: AreaResults | null;
  setAreaResults: (results: AreaResults | null) => void;
  isSearching: boolean;
  setIsSearching: (searching: boolean) => void;
}

const CollegesUniversitiesContext = createContext<
  CollegesUniversitiesContextType | undefined
>(undefined);

export function CollegesUniversitiesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const collegesLayerRef = useRef<FeatureLayer | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [layerVersion, setLayerVersion] = useState(0);
  const [areaResults, setAreaResults] = useState<AreaResults | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);

  useEffect(() => {
    const layer = collegesLayerRef.current;
    if (layer) {
      layer.definitionExpression = buildLayerDefinitionExpression(filters);
    }
  }, [filters, layerVersion]);

  const setFilter = useCallback(
    (partial: Partial<LayerFilters>) => {
      setSearchParams(
        (prev) => serializeFilters({ ...parseFilters(prev), ...partial }),
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const markLayerReady = useCallback(() => {
    setLayerVersion((v) => v + 1);
  }, []);

  return (
    <CollegesUniversitiesContext.Provider
      value={{
        collegesLayerRef,
        filters,
        setFilter,
        markLayerReady,
        areaResults,
        setAreaResults,
        isSearching,
        setIsSearching,
      }}
    >
      {children}
    </CollegesUniversitiesContext.Provider>
  );
}

export function useCollegesUniversities() {
  const context = useContext(CollegesUniversitiesContext);
  if (!context) {
    throw new Error(
      "useCollegesUniversities must be used within CollegesUniversitiesProvider",
    );
  }
  return context;
}
