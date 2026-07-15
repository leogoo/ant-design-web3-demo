import dynamic from "next/dynamic";

// ant-design/web3 的组件（ConnectButton / Address / NFTCard 等）内部大量使用 antd 的
// Tooltip/Popover，SSR 时服务端不渲染 aria-describedby，客户端 hydration 时又补上，
// 会触发 "Prop aria-describedby did not match" 的水合警告。
// 这些组件本来就需要浏览器环境（window.ethereum / wagmi），所以整页关闭 SSR。
const Web3Content = dynamic(() => import("@/components/Web3Content"), {
  ssr: false,
  loading: () => null,
});

export default function Web3() {
  return <Web3Content />;
}
