import { styled } from "@mui/material";

export enum BAR_ITEM_COLOR {
  RED = "red",
  BLUE = "blue",
  GREEN = "green",
}

type BarItemStyleDivProps = {
  height: number;
  color: BAR_ITEM_COLOR;
};

const BarItemStyledDiv = styled("div")<BarItemStyleDivProps>(
  ({ height, color }) => ({
    backgroundColor: color,
    width: "10px",
    height: height,
    flexShrink: 0,
    display: "inline-block",
  })
);

type BarItemProps = {
  height: number;
  color: BAR_ITEM_COLOR;
};

export function BarItem({ height, color }: BarItemProps) {
  return (
    <>
      <BarItemStyledDiv height={height} color={color} />
    </>
  );
}
