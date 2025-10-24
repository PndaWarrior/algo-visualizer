import { useCallback, useMemo, useState } from "react";
import AppHeader from "./components/AppHeader";
import { BarItem, BAR_ITEM_COLOR } from "./components/BarItem";
import {
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  Stack,
} from "@mui/material";

export type UpdateHighlightedBarItemIndexesHandler = (params: {
  add: number[];
  remove: number[];
}) => void;

export enum SORTING_ALGO_KEYS {
  "MERGE" = "merge",
  "QUICK" = "quick",
  "BUBBLE" = "bubble",
  "HEAP" = "heap",
}

export type SortingAlgorithmPropertiesType = {
  key: SORTING_ALGO_KEYS;
  label: string;
  function: (highlightHandler: UpdateHighlightedBarItemIndexesHandler) => void;
};

export const sortingAlgorithmProperties: SortingAlgorithmPropertiesType[] = [
  {
    key: SORTING_ALGO_KEYS.MERGE,
    label: "Merge Sort",
    function: () => {},
  },
  {
    key: SORTING_ALGO_KEYS.QUICK,
    label: "Quick Sort",
    function: () => {},
  },
  {
    key: SORTING_ALGO_KEYS.BUBBLE,
    label: "Bubble Sort",
    function: () => {},
  },
  {
    key: SORTING_ALGO_KEYS.HEAP,
    label: "Heap Sort",
    function: () => {},
  },
];

export default function App() {
  /* 
    States
  */
  const [highlightedBarItemIndexes, setHighlightedBarItemIndexes] = useState<
    Set<number>
  >(new Set());

  /*
    Initializing the array to be sorted
  */
  const barItemHeights: number[] = useMemo(() => {
    const items: number[] = [];
    for (let i = 0; i < 100; i++) {
      // The height of the bar should probalby be a set number, but we should allow user to minimize the height
      items.push(Math.floor(Math.random() * 600));
    }
    return items;
  }, []);

  /*
    Handler
  */
  const updateHighlightedBarItemIndexesHandler: UpdateHighlightedBarItemIndexesHandler =
    useCallback(({ add, remove }) => {
      setHighlightedBarItemIndexes((prev) => {
        const newSet = new Set(prev);
        add.forEach((value) => newSet.add(value));
        remove.forEach((value) => newSet.delete(value));
        return newSet;
      });
    }, []);

  const onClickStartSorting = useCallback(() => {
    updateHighlightedBarItemIndexesHandler({
      add: [1, 5, 10, 55, 56, 57, 58, 59, 60],
      remove: [],
    });
  }, []);

  const onSortingAlgoChange = useCallback(() => {}, []);

  return (
    <>
      <Stack
        width="100%"
        display="flex"
        flexDirection="column"
        alignItems="center"
        spacing={1}
      >
        <AppHeader />
        <Stack direction="row" height="100%" alignItems="center">
          <Button
            variant="contained"
            color="primary"
            onClick={onClickStartSorting}
          >
            Begin sorting simulation
          </Button>
          <Divider orientation="vertical" sx={{ margin: "10px" }} />
          <Stack direction="row">
            <FormControl>
              <FormLabel>Choose Sorting Algorithm</FormLabel>
              <RadioGroup
                row
                name="sorting-algo-select-group"
                defaultValue={SORTING_ALGO_KEYS.MERGE}
              >
                {sortingAlgorithmProperties.map((algo) => (
                  <FormControlLabel
                    value={algo.key}
                    key={algo.key}
                    control={<Radio />}
                    label={algo.label}
                  />
                ))}
              </RadioGroup>
            </FormControl>
          </Stack>

          <Divider orientation="vertical" sx={{ margin: "10px" }} />
          <Button variant="contained" color="secondary">
            Reset simulation
          </Button>
        </Stack>
      </Stack>
      <Stack
        height="100%"
        direction="row"
        spacing={0.5}
        alignItems="flex-end"
        flexGrow={1}
        sx={{
          overflowX: "auto",
        }}
      >
        {barItemHeights.map((height, index) => (
          <BarItem
            key={index}
            height={height}
            color={
              highlightedBarItemIndexes.has(index)
                ? BAR_ITEM_COLOR.BLUE
                : BAR_ITEM_COLOR.RED
            }
          />
        ))}
      </Stack>
    </>
  );
}
