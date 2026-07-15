import { useReadContract } from "wagmi";
import { useAccount } from "@ant-design/web3";

// 这个合约地址和 NFTCard 用的是同一个，是 ERC721，支持 balanceOf(address) -> uint256
const CONTRACT = "0xEcd0D12E21805803f70de03B72B1C162dB0898d9";

const CallTest = () => {
  const { account } = useAccount();
  const address = account?.address as `0x${string}` | undefined;

  const result = useReadContract({
    abi: [
      {
        type: "function",
        name: "balanceOf",
        stateMutability: "view",
        inputs: [{ name: "account", type: "address" }],
        outputs: [{ type: "uint256" }],
      },
    ],
    address: CONTRACT,
    functionName: "balanceOf",
    // 没连钱包时不传 args，并用 enabled 关掉请求，避免无意义的报错
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  if (!address) return <div>请先连接钱包，查看该地址持有的 NFT 数量</div>;
  if (result.isPending) return <div>读取中…</div>;
  if (result.error) {
    return <div>读取失败：{String(result.error.message ?? result.error)}</div>;
  }
  return <div>该地址持有的 NFT 数量：{result.data?.toString() ?? "0"}</div>;
};

export default CallTest;
