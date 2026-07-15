import { parseEther } from "viem";
import { Button, message } from "antd";
import { http, useReadContract, useWriteContract } from "wagmi";

const WriteContract = () => {
  const { writeContract } = useWriteContract();

  return (
    <Button
      onClick={() => {
        writeContract(
          {
            abi: [
              {
                type: "function",
                name: "mint",
                stateMutability: "payable",
                inputs: [
                  {
                    internalType: "uint256",
                    name: "quantity",
                    type: "uint256",
                  },
                ],
                outputs: [],
              },
            ],
            address: "0xEcd0D12E21805803f70de03B72B1C162dB0898d9",
            functionName: "mint",
            args: [BigInt(1)],
            value: parseEther("0.01"),
          },
          {
            onSuccess: () => {
              message.success("Mint Success");
            },
            onError: (err) => {
              message.error(err.message);
            },
          }
        );
      }}
    >
      mint
    </Button>
  )
}
export default WriteContract;
