import { http, useReadContract } from "wagmi";
import { Mainnet, WagmiWeb3ConfigProvider, MetaMask } from '@ant-design/web3-wagmi';
import { Address, NFTCard, Connector, ConnectButton, useAccount } from "@ant-design/web3";
import CallTest from './CallText';
import WriteContract from './WriteContract';

// 不要用 http() 的默认 RPC（eth.merkle.io）——它在浏览器里会被 CORS 拦截。
// 改用支持跨域的公共节点；正式项目建议换成自己的 Infura/Alchemy 节点。
// const MAINNET_RPC = "https://eth.drpc.org";
const MAINNET_RPC = 'https://api.zan.top/node/v1/eth/mainnet/d8d10ca6a6844bd7ac6e49e79de95284';

export default function Web3Content() {

  return (
    <WagmiWeb3ConfigProvider
      chains={[Mainnet]}
      transports={{
        [Mainnet.id]: http(MAINNET_RPC),
      }}
      wallets={[MetaMask()]}
    >
      <Address format address="0xEcd0D12E21805803f70de03B72B1C162dB0898d9" />
      <NFTCard
        address="0xEcd0D12E21805803f70de03B72B1C162dB0898d9"
        tokenId={641}
      />
      <Connector>
        <ConnectButton />
      </Connector>
      <CallTest />
      <WriteContract />
    </WagmiWeb3ConfigProvider>
  );
}
