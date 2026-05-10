import { techStack } from "@/lib/data";

export default function StackSection() {
  return (
    <section id="stack" className="py-24 border-b border-black/5">
      <div className="space-y-12">
        <h3 className="text-xl font-medium text-black">Stack</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {techStack.map((stack, index) => (
            <div key={index} className="space-y-4">
              <h4 className="text-sm font-medium text-black">{stack.category}</h4>
              <ul className="space-y-2">
                {stack.items.map((item, idx) => (
                  <li key={idx} className="text-sm text-neutral-500">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}