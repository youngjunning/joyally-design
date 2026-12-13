import DesignLayout, { metadata } from './joyally-design/layout';
import Overview from './joyally-design/page';

export { metadata };

export default function Home() {
  return <DesignLayout><Overview /></DesignLayout>;
}
