"use client";

import { useState } from "react";

export const MATERIAL_ICONS = [
  { icon: "web", label: "Frontend / UI (web)" },
  { icon: "api", label: "Backend / API (api)" },
  { icon: "database", label: "Database / Storage (database)" },
  { icon: "cloud", label: "DevOps / Infra (cloud)" },
  { icon: "terminal", label: "Tools / CLI (terminal)" },
  { icon: "smartphone", label: "Mobile / App (smartphone)" },
  { icon: "smart_toy", label: "AI / ML (smart_toy)" },
  { icon: "language", label: "Languages / Core (language)" },
  { icon: "hub", label: "Networking / Hub (hub)" },
  { icon: "data_object", label: "Data & Logic (data_object)" },
];

export const CATEGORY_TO_DEVICONS: Record<string, { icon: string, label: string }[]> = {
  "Frontend / UI": [
    { icon: "devicon-react-original", label: "React" },
    { icon: "devicon-nextjs-plain", label: "Next.js" },
    { icon: "devicon-vuejs-plain", label: "Vue.js" },
    { icon: "devicon-nuxtjs-plain", label: "Nuxt.js" },
    { icon: "devicon-angularjs-plain", label: "Angular" },
    { icon: "devicon-svelte-plain", label: "Svelte" },
    { icon: "rocket_launch", label: "SvelteKit" },
    { icon: "devicon-solidjs-plain", label: "SolidJS" },
    { icon: "devicon-astro-plain", label: "Astro" },
    { icon: "devicon-remix-original", label: "Remix" },
    { icon: "devicon-qwik-plain", label: "Qwik" },
    { icon: "devicon-htmx-plain", label: "HTMX" },
    { icon: "devicon-alpinejs-original", label: "Alpine.js" },
    { icon: "palette", label: "Shadcn UI" },
    { icon: "palette", label: "Radix UI" },
    { icon: "palette", label: "Framer Motion" },
    { icon: "palette", label: "GSAP" },
    { icon: "menu_book", label: "Storybook" },
    { icon: "devicon-ember-original-wordmark", label: "Ember.js" },
    { icon: "devicon-backbonejs-plain", label: "Backbone.js" },
    { icon: "devicon-html5-plain", label: "HTML5" },
    { icon: "devicon-css3-plain", label: "CSS3" },
    { icon: "devicon-sass-original", label: "Sass" },
    { icon: "devicon-less-plain-wordmark", label: "Less" },
    { icon: "devicon-stylus-original", label: "Stylus" },
    { icon: "devicon-tailwindcss-original", label: "Tailwind CSS" },
    { icon: "devicon-bootstrap-plain", label: "Bootstrap" },
    { icon: "devicon-materialui-plain", label: "Material UI" },
    { icon: "devicon-bulma-plain", label: "Bulma" },
    { icon: "devicon-foundation-plain", label: "Foundation" },
    { icon: "devicon-uikit-plain", label: "UIkit" },
    { icon: "devicon-jquery-plain", label: "jQuery" },
    { icon: "devicon-redux-original", label: "Redux" },
    { icon: "devicon-zustand-plain", label: "Zustand" },
    { icon: "devicon-webpack-plain", label: "Webpack" },
    { icon: "devicon-turbo-original", label: "Turbopack" },
    { icon: "devicon-babel-plain", label: "Babel" },
    { icon: "devicon-vite-original", label: "Vite" },
    { icon: "devicon-threejs-original", label: "Three.js" },
    { icon: "devicon-d3js-plain", label: "D3.js" },
    { icon: "devicon-gatsby-plain", label: "Gatsby" },
    { icon: "devicon-gridsome-plain", label: "Gridsome" },
    { icon: "devicon-npm-original-wordmark", label: "NPM" },
    { icon: "devicon-yarn-plain", label: "Yarn" },
    { icon: "devicon-pnpm-plain", label: "pnpm" },
    { icon: "devicon-jest-plain", label: "Jest" },
    { icon: "devicon-mocha-plain", label: "Mocha" },
    { icon: "devicon-jasmine-plain", label: "Jasmine" },
    { icon: "devicon-cypressio-plain", label: "Cypress" },
    { icon: "devicon-playwright-plain", label: "Playwright" },
    { icon: "devicon-puppeteer-plain", label: "Puppeteer" },
  ],
  "Backend / API": [
    { icon: "devicon-nodejs-plain", label: "Node.js" },
    { icon: "devicon-bun-plain", label: "Bun" },
    { icon: "devicon-denojs-original", label: "Deno" },
    { icon: "devicon-trpc-plain", label: "tRPC" },
    { icon: "api", label: "Hono" },
    { icon: "devicon-fastify-plain", label: "Fastify" },
    { icon: "api", label: "Koa" },
    { icon: "devicon-express-original", label: "Express" },
    { icon: "devicon-nestjs-original", label: "NestJS" },
    { icon: "devicon-django-plain", label: "Django" },
    { icon: "devicon-flask-original", label: "Flask" },
    { icon: "devicon-fastapi-plain", label: "FastAPI" },
    { icon: "devicon-spring-original", label: "Spring" },
    { icon: "devicon-rails-plain", label: "Ruby on Rails" },
    { icon: "devicon-laravel-plain", label: "Laravel" },
    { icon: "devicon-dot-net-plain", label: ".NET" },
    { icon: "devicon-dotnetcore-plain", label: ".NET Core" },
    { icon: "devicon-graphql-plain", label: "GraphQL" },
    { icon: "api", label: "REST API" },
    { icon: "devicon-grpc-plain", label: "gRPC" },
    { icon: "api", label: "SOAP" },
    { icon: "api", label: "WebSockets" },
    { icon: "api", label: "WebRTC" },
    { icon: "devicon-openapi-original", label: "OpenAPI / Swagger" },
    { icon: "api", label: "Webhooks" },
    { icon: "key", label: "JWT" },
    { icon: "api", label: "Apollo" },
    { icon: "devicon-socketio-original", label: "Socket.io" },
    { icon: "devicon-php-plain", label: "PHP Backend" },
    { icon: "devicon-go-plain", label: "Go Backend" },
    { icon: "devicon-ruby-plain", label: "Ruby Backend" },
    { icon: "devicon-elixir-plain", label: "Elixir" },
    { icon: "devicon-phoenix-plain", label: "Phoenix" },
    { icon: "devicon-cakephp-plain", label: "CakePHP" },
    { icon: "devicon-codeigniter-plain", label: "CodeIgniter" },
    { icon: "devicon-symfony-original", label: "Symfony" },
    { icon: "devicon-zend-plain", label: "Zend" },
    { icon: "devicon-rust-plain", label: "Rust Backend" },
    { icon: "devicon-java-plain", label: "Java Backend" },
    { icon: "devicon-kotlin-plain", label: "Kotlin Backend" },
    { icon: "devicon-scala-plain", label: "Scala Backend" },
    { icon: "devicon-clojure-line", label: "Clojure" },
    { icon: "devicon-erlang-plain", label: "Erlang" },
  ],
  "Database / Storage": [
    { icon: "devicon-prisma-original", label: "Prisma (ORM)" },
    { icon: "database", label: "PlanetScale" },
    { icon: "database", label: "Neon" },
    { icon: "database", label: "Upstash" },
    { icon: "database", label: "Pinecone (Vector DB)" },
    { icon: "database", label: "Weaviate (Vector DB)" },
    { icon: "devicon-mongodb-plain", label: "MongoDB" },
    { icon: "devicon-postgresql-plain", label: "PostgreSQL" },
    { icon: "devicon-mysql-plain", label: "MySQL" },
    { icon: "devicon-sqlite-plain", label: "SQLite" },
    { icon: "devicon-redis-plain", label: "Redis" },
    { icon: "devicon-firebase-plain", label: "Firebase" },
    { icon: "devicon-supabase-plain", label: "Supabase" },
    { icon: "devicon-oracle-original", label: "Oracle" },
    { icon: "devicon-microsoftsqlserver-plain", label: "SQL Server" },
    { icon: "devicon-cassandra-plain", label: "Cassandra" },
    { icon: "devicon-neo4j-plain", label: "Neo4j" },
    { icon: "devicon-couchdb-plain", label: "CouchDB" },
    { icon: "devicon-sequelize-plain", label: "Sequelize" },
    { icon: "devicon-mariadb-plain", label: "MariaDB" },
    { icon: "devicon-cockroachdb-plain", label: "CockroachDB" },
    { icon: "devicon-influxdb-original", label: "InfluxDB" },
    { icon: "devicon-appwrite-original", label: "Appwrite" },
    { icon: "devicon-amazonwebservices-plain-wordmark", label: "DynamoDB (AWS)" },
  ],
  "DevOps / Infra": [
    { icon: "devicon-vercel-original", label: "Vercel" },
    { icon: "devicon-netlify-plain", label: "Netlify" },
    { icon: "devicon-cloudflare-plain", label: "Cloudflare" },
    { icon: "devicon-docker-plain", label: "Docker" },
    { icon: "devicon-kubernetes-plain", label: "Kubernetes" },
    { icon: "devicon-amazonwebservices-plain-wordmark", label: "AWS" },
    { icon: "devicon-googlecloud-plain", label: "Google Cloud" },
    { icon: "devicon-azure-plain", label: "Azure" },
    { icon: "devicon-terraform-plain", label: "Terraform" },
    { icon: "devicon-ansible-plain", label: "Ansible" },
    { icon: "devicon-jenkins-line", label: "Jenkins" },
    { icon: "devicon-github-original", label: "GitHub Actions" },
    { icon: "devicon-gitlab-plain", label: "GitLab CI" },
    { icon: "devicon-circleci-plain", label: "CircleCI" },
    { icon: "devicon-travis-plain", label: "Travis CI" },
    { icon: "devicon-nginx-original", label: "Nginx" },
    { icon: "devicon-apache-plain", label: "Apache" },
    { icon: "devicon-tomcat-line", label: "Tomcat" },
    { icon: "devicon-heroku-original", label: "Heroku" },
    { icon: "devicon-digitalocean-original", label: "DigitalOcean" },
    { icon: "devicon-argocd-plain", label: "ArgoCD" },
    { icon: "devicon-vagrant-plain", label: "Vagrant" },
    { icon: "devicon-prometheus-original", label: "Prometheus" },
    { icon: "devicon-grafana-original", label: "Grafana" },
    { icon: "devicon-splunk-original-wordmark", label: "Splunk" },
    { icon: "devicon-puppet-plain", label: "Puppet" },
    { icon: "devicon-chef-plain", label: "Chef" },
  ],
  "Tools / CLI": [
    { icon: "devicon-git-plain", label: "Git" },
    { icon: "devicon-github-original", label: "GitHub" },
    { icon: "devicon-gitlab-plain", label: "GitLab" },
    { icon: "devicon-bitbucket-original", label: "Bitbucket" },
    { icon: "devicon-linux-plain", label: "Linux" },
    { icon: "devicon-ubuntu-plain", label: "Ubuntu" },
    { icon: "devicon-debian-plain", label: "Debian" },
    { icon: "devicon-centos-plain", label: "CentOS" },
    { icon: "devicon-redhat-plain", label: "Red Hat" },
    { icon: "devicon-fedora-plain", label: "Fedora" },
    { icon: "devicon-windows8-original", label: "Windows" },
    { icon: "devicon-apple-original", label: "macOS" },
    { icon: "devicon-bash-plain", label: "Bash" },
    { icon: "devicon-vim-plain", label: "Vim" },
    { icon: "devicon-vscode-plain", label: "VS Code" },
    { icon: "devicon-webstorm-plain", label: "WebStorm" },
    { icon: "devicon-intellij-plain", label: "IntelliJ" },
    { icon: "devicon-phpstorm-plain", label: "PhpStorm" },
    { icon: "devicon-pycharm-plain", label: "PyCharm" },
    { icon: "devicon-rubymine-plain", label: "RubyMine" },
    { icon: "devicon-figma-plain", label: "Figma" },
    { icon: "devicon-jira-plain", label: "Jira" },
    { icon: "devicon-trello-plain", label: "Trello" },
    { icon: "devicon-confluence-plain", label: "Confluence" },
    { icon: "devicon-slack-plain", label: "Slack" },
    { icon: "devicon-putty-plain", label: "PuTTY" },
    { icon: "devicon-nano-plain", label: "Nano" },
    { icon: "devicon-swagger-plain", label: "Swagger" },
    { icon: "devicon-postman-plain", label: "Postman" },
  ],
  "Mobile / App": [
    { icon: "devicon-react-original", label: "React Native" },
    { icon: "smartphone", label: "Expo" },
    { icon: "devicon-flutter-plain", label: "Flutter" },
    { icon: "devicon-swift-plain", label: "Swift" },
    { icon: "devicon-kotlin-plain", label: "Kotlin" },
    { icon: "devicon-android-plain", label: "Android" },
    { icon: "devicon-apple-original", label: "iOS" },
    { icon: "devicon-ionic-original", label: "Ionic" },
    { icon: "devicon-dart-plain", label: "Dart" },
    { icon: "devicon-xcode-plain", label: "Xcode" },
    { icon: "devicon-electron-original", label: "Electron" },
    { icon: "devicon-cordova-plain", label: "Cordova" },
    { icon: "devicon-objectivec-plain", label: "Objective-C" },
    { icon: "devicon-capacitor-plain", label: "Capacitor" },
    { icon: "devicon-tauri-plain", label: "Tauri" },
    { icon: "devicon-nativescript-plain", label: "NativeScript" },
    { icon: "devicon-xamarin-original", label: "Xamarin" },
  ],
  "AI / ML": [
    { icon: "smart_toy", label: "OpenAI" },
    { icon: "smart_toy", label: "Anthropic" },
    { icon: "smart_toy", label: "Hugging Face" },
    { icon: "smart_toy", label: "LangChain" },
    { icon: "smart_toy", label: "LlamaIndex" },
    { icon: "devicon-python-plain", label: "Python" },
    { icon: "devicon-tensorflow-original", label: "TensorFlow" },
    { icon: "devicon-pytorch-original", label: "PyTorch" },
    { icon: "devicon-pandas-plain", label: "Pandas" },
    { icon: "devicon-numpy-original", label: "NumPy" },
    { icon: "devicon-jupyter-plain", label: "Jupyter" },
    { icon: "devicon-scikitlearn-plain", label: "Scikit-learn" },
    { icon: "devicon-opencv-plain", label: "OpenCV" },
    { icon: "devicon-keras-plain", label: "Keras" },
    { icon: "devicon-matlab-plain", label: "MATLAB" },
    { icon: "devicon-r-plain", label: "R" },
    { icon: "devicon-theano-plain", label: "Theano" },
  ],
  "Languages / Core": [
    { icon: "devicon-javascript-plain", label: "JavaScript" },
    { icon: "devicon-typescript-plain", label: "TypeScript" },
    { icon: "devicon-python-plain", label: "Python" },
    { icon: "devicon-java-plain", label: "Java" },
    { icon: "devicon-c-plain", label: "C" },
    { icon: "devicon-cplusplus-plain", label: "C++" },
    { icon: "devicon-csharp-plain", label: "C#" },
    { icon: "devicon-ruby-plain", label: "Ruby" },
    { icon: "devicon-php-plain", label: "PHP" },
    { icon: "devicon-go-plain", label: "Go" },
    { icon: "devicon-rust-plain", label: "Rust" },
    { icon: "devicon-swift-plain", label: "Swift" },
    { icon: "devicon-kotlin-plain", label: "Kotlin" },
    { icon: "devicon-dart-plain", label: "Dart" },
    { icon: "devicon-scala-plain", label: "Scala" },
    { icon: "devicon-haskell-plain", label: "Haskell" },
    { icon: "devicon-lua-plain", label: "Lua" },
    { icon: "devicon-julia-plain", label: "Julia" },
    { icon: "devicon-fsharp-plain", label: "F#" },
    { icon: "devicon-solidity-plain", label: "Solidity" },
    { icon: "devicon-clojure-line", label: "Clojure" },
    { icon: "devicon-erlang-plain", label: "Erlang" },
    { icon: "devicon-elixir-plain", label: "Elixir" },
    { icon: "devicon-ocaml-plain", label: "OCaml" },
    { icon: "devicon-groovy-plain", label: "Groovy" },
    { icon: "devicon-crystal-plain", label: "Crystal" },
    { icon: "devicon-zig-plain", label: "Zig" },
  ],
  "Networking / Hub": [
    { icon: "devicon-graphql-plain", label: "GraphQL" },
    { icon: "devicon-nginx-original", label: "Nginx" },
    { icon: "devicon-apache-plain", label: "Apache" },
    { icon: "devicon-linux-plain", label: "Networking" },
    { icon: "devicon-traefik-plain", label: "Traefik" },
    { icon: "devicon-haproxy-plain", label: "HAProxy" },
    { icon: "devicon-envoy-plain", label: "Envoy" },
    { icon: "devicon-socketio-original", label: "Socket.io" },
    { icon: "devicon-swagger-plain", label: "Swagger / OpenAPI" },
  ],
  "Data & Logic": [
    { icon: "devicon-python-plain", label: "Python Scripts" },
    { icon: "devicon-pandas-plain", label: "Data Pipelines" },
    { icon: "devicon-apachekafka-original", label: "Apache Kafka" },
    { icon: "devicon-elasticsearch-plain", label: "Elasticsearch" },
    { icon: "devicon-prometheus-original", label: "Prometheus" },
    { icon: "devicon-grafana-original", label: "Grafana" },
    { icon: "devicon-hadoop-plain", label: "Hadoop" },
    { icon: "devicon-logstash-plain", label: "Logstash" },
    { icon: "devicon-rabbitmq-plain", label: "RabbitMQ" },
  ],
};

export const ALL_DEVICONS = Array.from(
  new Map(
    Object.values(CATEGORY_TO_DEVICONS)
      .flat()
      .map((item) => [item.label, item])
  ).values()
).sort((a, b) => a.label.localeCompare(b.label));

export function CustomDropdown({ options, value, activeIcon, onChange, placeholder }: { options: {icon: string, label: string}[], value: string, activeIcon?: string, onChange: (v: string, customIcon?: string) => void, placeholder: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const isPreset = !value || options.some(o => o.label.toLowerCase() === value.toLowerCase() || o.icon === value);
  const [isCustom, setIsCustom] = useState(!isPreset);
  const selectedOption = options.find(o => o.label.toLowerCase() === value.toLowerCase() || o.icon === value);
  const renderIcon = selectedOption ? selectedOption.icon : (activeIcon || "");

  const [localCustomName, setLocalCustomName] = useState(value && !isPreset ? value : "");
  const [localCustomIcon, setLocalCustomIcon] = useState(activeIcon && !isPreset ? activeIcon : "");

  if (isCustom) {
    return (
      <div className="flex flex-col gap-3 w-full p-3 border-4 border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] neo-shadow-xs relative z-10">
        <div>
           <label className="block text-xs font-bold mb-1 opacity-80 uppercase tracking-wider">Tech Name</label>
           <input 
             className="admin-input flex-1 w-full text-sm placeholder:text-gray-500! placeholder:opacity-100!"
             value={localCustomName}
             onChange={e => setLocalCustomName(e.target.value)}
             placeholder="e.g. My Framework"
             autoFocus
           />
        </div>
        <div>
           <label className="block text-xs font-bold mb-1 opacity-80 uppercase tracking-wider flex justify-between items-center">
             <span>Icon Class (Optional)</span>
             {localCustomIcon && (
                <span className="flex items-center gap-1 bg-black/10 dark:bg-white/10 px-1 py-0.5 rounded text-[10px]">
                  Preview: 
                  {localCustomIcon.startsWith("devicon-") && <i className={`${localCustomIcon} colored text-sm`}></i>}
                  {!localCustomIcon.startsWith("devicon-") && !localCustomIcon.includes(" ") && !localCustomIcon.includes("/") && <span className="material-symbols-outlined text-sm">{localCustomIcon}</span>}
                </span>
             )}
           </label>
           <input 
             className="admin-input flex-1 w-full text-sm placeholder:text-gray-500! placeholder:opacity-100!"
             value={localCustomIcon}
             onChange={e => setLocalCustomIcon(e.target.value)}
             placeholder="e.g. devicon-react-original OR api"
           />
           <div className="text-xs font-bold mt-2 space-x-2 bg-[var(--color-admin-surface-dim)] p-2 border-2 border-[var(--color-admin-border)] inline-block">
             <span className="text-[var(--color-admin-text)]">Need icons?</span>
             <a href="https://devicon.dev/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-admin-blue)] underline hover:text-[var(--color-admin-pink)] transition-colors">Devicon</a>
             <span className="opacity-50">|</span>
             <a href="https://fonts.google.com/icons?icon.style=Outlined" target="_blank" rel="noopener noreferrer" className="text-[var(--color-admin-blue)] underline hover:text-[var(--color-admin-pink)] transition-colors">Material Symbols</a>
           </div>
        </div>

        <div className="flex justify-end gap-2 mt-1">
           <button 
             type="button" 
             onClick={() => { setIsCustom(false); onChange(""); }}
             className="px-3 py-1 bg-transparent border-2 border-[var(--color-admin-border)] hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-sm font-bold"
           >
             Cancel
           </button>
           <button 
             type="button" 
             onClick={() => { setIsCustom(false); onChange(localCustomName, localCustomIcon); }}
             className="px-3 py-1 bg-[var(--color-admin-blue)] text-black border-2 border-[var(--color-admin-border)] hover:bg-[var(--color-admin-pink)] transition-colors text-sm font-bold"
             disabled={!localCustomName.trim()}
           >
             Add Custom
           </button>
        </div>
      </div>
    );
  }

  const filteredOptions = options.filter(o => 
    o.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
    o.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative w-full min-w-0">
       <div 
         className="admin-input neo-shadow-xs flex justify-between items-center w-full text-left cursor-pointer bg-[var(--color-admin-surface)] text-[var(--color-admin-text)] select-none min-w-0 gap-2"
         onClick={() => setIsOpen(!isOpen)}
       >
         <span className="truncate opacity-90 flex items-center gap-2 flex-1 min-w-0">
           {renderIcon && renderIcon.startsWith("devicon-") && <i className={`${renderIcon} colored text-xl shrink-0`}></i>}
           {renderIcon && !renderIcon.startsWith("devicon-") && !renderIcon.includes(" ") && !renderIcon.includes("/") && <span className="material-symbols-outlined text-xl shrink-0">{renderIcon}</span>}
           <span className="truncate">{value ? options.find(o => o.label.toLowerCase() === value.toLowerCase() || o.icon === value)?.label || value : placeholder}</span>
         </span>
         <span className="material-symbols-outlined shrink-0">{isOpen ? 'expand_less' : 'expand_more'}</span>
       </div>
       
       {isOpen && (
         <>
           <div className="fixed inset-0 z-[100]" onClick={() => { setIsOpen(false); setSearchQuery(""); }}></div>
           <div className="absolute z-[101] mt-2 w-full max-h-80 flex flex-col bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] neo-shadow">
              <div className="p-2 border-b-4 border-[var(--color-admin-border)] sticky top-0 bg-[var(--color-admin-surface)] z-10">
                 <input 
                   autoFocus
                   type="text" 
                   placeholder="Type to search options..." 
                   className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] p-2 text-[var(--color-admin-text)] admin-body-md outline-none focus:border-[var(--color-admin-primary)] transition-colors placeholder:text-gray-500! placeholder:opacity-100!"
                   value={searchQuery}
                   onChange={e => setSearchQuery(e.target.value)}
                   onClick={e => e.stopPropagation()}
                 />
              </div>
              
              <div className="overflow-y-auto flex-1">
                <div 
                  className="p-3 border-b-2 border-[var(--color-admin-border)] hover:bg-[var(--color-admin-surface-dim)] cursor-pointer admin-label-bold transition-colors opacity-70"
                  onClick={() => { onChange(""); setIsOpen(false); setIsCustom(false); setSearchQuery(""); }}
                >
                  (Blank / Clear)
                </div>
                {filteredOptions.map((o, idx) => (
                    <div 
                     key={`${o.icon}-${o.label}-${idx}`} 
                     className="p-3 border-b-2 border-[var(--color-admin-border)] hover:bg-[var(--color-admin-primary-container)] hover:text-black cursor-pointer admin-label-bold transition-colors flex items-center gap-3"
                     onClick={() => { onChange(o.label); setIsOpen(false); setSearchQuery(""); }}
                   >
                     {o.icon.startsWith("devicon-") && <i className={`${o.icon} colored text-xl`}></i>}
                     {!o.icon.startsWith("devicon-") && !o.icon.includes(" ") && !o.icon.includes("/") && <span className="material-symbols-outlined text-xl">{o.icon}</span>}
                     {o.label}
                   </div>
                ))}
                {filteredOptions.length === 0 && (
                   <div className="p-4 text-center opacity-50 italic admin-body-md">No matching options found.</div>
                )}
              </div>
              
              <div 
                className="p-3 bg-[var(--color-admin-surface-container)] hover:bg-[var(--color-admin-mint)] hover:text-black cursor-pointer admin-label-bold transition-colors text-center uppercase border-t-4 border-[var(--color-admin-border)] z-10 shrink-0"
                onClick={() => { setIsCustom(true); setIsOpen(false); onChange(searchQuery); setSearchQuery(""); }}
              >
                + Type Custom Value
              </div>
           </div>
         </>
       )}
    </div>
  );
}
