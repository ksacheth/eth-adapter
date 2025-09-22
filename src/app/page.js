import { Connectors } from "./components/Connectors";
import { SendEth } from "./components/SendEth";
import { ShowBalance } from "./components/ShowBalance";
import { Providers } from "./providers";
export default function Home() {
  return (
    <Providers>
      <div>
        <Connectors />
        <ShowBalance />
        <SendEth />
      </div>
    </Providers>
  );
}
