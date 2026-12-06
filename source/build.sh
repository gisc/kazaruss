set -e
cd /tmp/kz
rm -rf site/* && mkdir -p site
cat src/base.css src/style.css > /tmp/kz/all.css
cp all.css src/_all.css
npx esbuild src/main.tsx --bundle --minify --outfile=site/app.js --loader:.jpg=file --asset-names=hero-[hash] --public-path=. --jsx=automatic --target=es2019 --define:process.env.NODE_ENV='"production"' 
