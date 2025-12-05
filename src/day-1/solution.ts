const createDial = () => {
  let index = 0;
  const dialBase = Array.from(Array(100)).map(() => index++);
  return dialBase;
};

const parseData = (data: string) => {
  const dataLines = data.split("\n");
  const parsedData = dataLines.map((line) => ({
    direction: line[0],
    value: Number(line.substring(1)),
  }));
  return parsedData;
};

export const solutionPartOne = (data: string) => {
  const parsedData = parseData(data);
  const dial = createDial();
  let zeroDialCount = 0;
  let currentRotationIndex = 50;

  parsedData.forEach((r) => {
    const offset =
      r.direction === "L"
        ? currentRotationIndex - r.value
        : currentRotationIndex + r.value;
    const roundOffset =
      dial.length * Math.floor(Math.abs(offset) / dial.length);

    const idx = offset + (offset < 0 ? roundOffset : roundOffset * -1);

    const valueAtIndex = dial.at(idx);
    console.log(
      `ValueAt: ${valueAtIndex} | GoToIndex: ${idx} | Val: ${r.value} | Direction: ${r.direction}`,
    );

    const indexOfValue = dial.indexOf(valueAtIndex!);
    currentRotationIndex = indexOfValue;

    if (currentRotationIndex === 0) zeroDialCount++;
  });

  console.log(`Solution part 1: ${zeroDialCount}`);
  return zeroDialCount;
};

export const solutionPartTwo = (data: string) => {
  // console.log(data);
};
