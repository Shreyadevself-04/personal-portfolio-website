import * as runtime from "react/jsx-runtime";
import { FrostedCard } from "@/components/ui/FrostedCard";

// Components available inside .mdx files, e.g. <FrostedCard>...</FrostedCard>
const components = { FrostedCard };

/** Renders a Velite-compiled MDX body (a function-body string). */
export function MDXContent({ code }: { code: string }) {
  const Component = new Function(code)({ ...runtime }).default;
  return <Component components={components} />;
}
