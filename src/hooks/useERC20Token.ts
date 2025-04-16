const useERC20Token = (address: string) => {
  const [balance, setBalance] = React.useState<number>(0);
  const [error, setError] = React.useState<string>();
  const [allowance, setAllowance] = React.useState<number>(0);
};
