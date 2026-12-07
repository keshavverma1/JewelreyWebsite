import React from "react";
import { useSearchParams, Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import api from "../api/api";
import { Auth } from "../context/AuthContext";

const WHATSAPP_NUMBER = "918171547808";

const formatPrice = (value, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);

const buildWhatsAppLink = (product) => {
  const text = `Hi! I'm interested in the ${
    product.name || "jewellery product"
  } (SKU: ${product.sku || "N/A"}). Could you share the price, material, weight, sizing and availability?`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

// Search API response kisi bhi shape me aaye, products array nikal lo
const getProductsFromResponse = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.products)) return data.products;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.products)) return data.data.products;
  if (Array.isArray(data?.results)) return data.results;
  if (Array.isArray(data?.result)) return data.result;

  return [];
};

const getProductImages = (product) => {
  if (Array.isArray(product?.images)) {
    return product.images
      .map((image) => (typeof image === "string" ? { url: image } : image))
      .filter((image) => image?.url);
  }

  if (product?.image) return [{ url: product.image }];
  if (product?.imageUrl) return [{ url: product.imageUrl }];

  return [];
};

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.52 3.48A11.87 11.87 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.91 9.9Zm5.44-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

const HeartIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.4 4.5c2 0 3.5 1.1 4.3 2.4.4.6.8.6 1.2 0 .8-1.3 2.3-2.4 4.3-2.4 3.7 0 5.5 3.9 4 7.3C19.5 16.4 12 21 12 21Z" />
  </svg>
);

// CategoryPages wali hi theme
const THEME = {
  "--pk-bg": "#FBF6EE",
  "--pk-card": "#FFFFFF",
  "--pk-line": "#EADBC3",
  "--pk-ink": "#3B1A1A",
  "--pk-maroon": "#6B0F1A",
  "--pk-maroon-dark": "#520B14",
  "--pk-gold": "#B07A1E",
};

const IMAGE_RATIO = { aspectRatio: "4 / 5" };
const TWO_LINES = {
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
};

const SkeletonCard = () => (
  <div
    aria-hidden="true"
    className="flex flex-col overflow-hidden rounded-2xl border border-[var(--pk-line)] bg-[var(--pk-card)]"
  >
    <div className="p-2">
      <div
        style={IMAGE_RATIO}
        className="rounded-xl bg-[#F3EADB] motion-safe:animate-pulse"
      />
    </div>
    <div className="space-y-2.5 px-4 pb-4 pt-2">
      <div className="h-4 w-3/4 rounded bg-[#F3EADB] motion-safe:animate-pulse" />
      <div className="h-4 w-1/3 rounded bg-[#F3EADB] motion-safe:animate-pulse" />
      <div className="mt-4 h-10 rounded-xl bg-[#F3EADB] motion-safe:animate-pulse" />
    </div>
  </div>
);

const ProductCard = React.memo(({ product, wishlist, setWishlist }) => {
  const { setWishOpen } = React.useContext(Auth);
  const [imgFailed, setImgFailed] = React.useState(false);
  const [hoverFailed, setHoverFailed] = React.useState(false);
  const [imgLoaded, setImgLoaded] = React.useState(false);

  const images = getProductImages(product);
  const image = images.find((img) => img.isPrimary) || images[0];
  const hoverImage = images.find((img) => img !== image);
  const showHover = Boolean(hoverImage) && !hoverFailed;

  const price = product.price ?? product.sellingPrice;
  const hasPrice = typeof price === "number" && Number.isFinite(price);

  const soldOut =
    product.stockStatus === "out-of-stock" ||
    product.stockStatus === "out_of_stock" ||
    product.stock === 0;

  const productUrl = `/product/${product.sku}/${product._id}`;
  const displayName = product.name || product.title || "PK Jewellery";
  const isWishlisted = wishlist.some((item) => item._id === product._id);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--pk-line)] bg-[var(--pk-card)] shadow-[0_1px_2px_rgba(59,26,26,0.05)] motion-safe:transition-all motion-safe:duration-300 hover:-translate-y-1 hover:border-[var(--pk-gold)]/50 hover:shadow-[0_20px_40px_-18px_rgba(107,15,26,0.35)]">
      <div className="p-2">
        <Link
          to={productUrl}
          style={IMAGE_RATIO}
          className={`relative block overflow-hidden rounded-xl bg-[#F3EADB] ${
            image && !imgFailed && !imgLoaded ? "motion-safe:animate-pulse" : ""
          }`}
        >
          {image && !imgFailed ? (
            <>
              <img
                src={image.url}
                alt={image.alt || displayName}
                loading="lazy"
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgFailed(true)}
                className={`absolute inset-0 h-full w-full select-none object-cover [-webkit-user-drag:none] motion-safe:transition-all motion-safe:duration-500 ${
                  !imgLoaded
                    ? "opacity-0"
                    : showHover
                      ? "opacity-100 group-hover:opacity-0"
                      : "opacity-100 motion-safe:duration-700 group-hover:scale-105"
                }`}
              />

              {showHover && (
                <img
                  src={hoverImage.url}
                  alt={hoverImage.alt || `${displayName} alternate view`}
                  loading="lazy"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onContextMenu={(e) => e.preventDefault()}
                  onError={() => setHoverFailed(true)}
                  className="absolute inset-0 h-full w-full select-none object-cover opacity-0 [-webkit-user-drag:none] motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <div className="flex h-full items-center justify-center px-6 text-center font-['Fraunces'] text-lg italic text-[var(--pk-ink)]/50">
              Photo coming soon
            </div>
          )}

          {/* Wishlist button */}
          <button
            type="button"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            className={`absolute left-2.5 top-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pk-gold)] ${
              isWishlisted
                ? "bg-[var(--pk-maroon)] text-white"
                : "bg-white/90 text-[var(--pk-maroon)] hover:bg-[var(--pk-maroon)] hover:text-white"
            }`}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              setWishlist((prev) => {
                const alreadyExists = prev.some(
                  (item) => item._id === product._id,
                );

                const updatedWishlist = alreadyExists
                  ? prev.filter((item) => item._id !== product._id)
                  : [...prev, product];

                localStorage.setItem(
                  "wishlist",
                  JSON.stringify(updatedWishlist),
                );
                return updatedWishlist;
              });
              setWishOpen(true);
            }}
          >
            <HeartIcon className="h-5 w-5" />
          </button>

          {product.sku && (
            <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[var(--pk-ink)]/80 shadow-sm backdrop-blur">
              {product.sku}
            </span>
          )}

          {soldOut && (
            <span className="absolute right-2.5 top-2.5 rounded-full bg-[var(--pk-ink)] px-3 py-1 text-xs font-medium text-white">
              Sold out
            </span>
          )}
        </Link>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-2">
        <Link to={productUrl}>
          <h3
            style={TWO_LINES}
            className="min-h-[2.75rem] font-['Fraunces'] text-base font-medium leading-snug text-[var(--pk-ink)] sm:text-lg"
          >
            {displayName}
          </h3>
        </Link>

        <p className="mt-1.5 text-base font-semibold text-[var(--pk-gold)]">
          {hasPrice
            ? formatPrice(price, product.currency || "INR")
            : "Price on request"}
        </p>

        <div className="mt-4 border-t border-dashed border-[var(--pk-line)] pt-4">
          <a
            href={buildWhatsAppLink({ ...product, name: displayName })}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={soldOut}
            onClick={(event) => {
              if (soldOut) event.preventDefault();
            }}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] ${
              soldOut
                ? "pointer-events-none bg-[var(--pk-ink)]/10 text-[var(--pk-ink)]/40 shadow-none"
                : "bg-[#25D366] text-white hover:bg-[#1EBE5A] active:bg-[#18A94F]"
            }`}
          >
            <WhatsAppIcon className="h-5 w-5" />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
});

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const { wishlist, setWishlist } = React.useContext(Auth);

  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const query = searchParams.get("q") || "";
  const trimmedQuery = query.trim();

  React.useEffect(() => {
    // query khali ho to API call nahi
    if (!trimmedQuery) {
      setProducts([]);
      setError("");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchSearchResults = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(
          `/api/search?query=${encodeURIComponent(trimmedQuery)}`,
          { signal: controller.signal },
        );

        if (controller.signal.aborted) return;

        const results = getProductsFromResponse(response.data).filter(
          (product) => product?.isActive !== false,
        );

        setProducts(results);
      } catch (err) {
        if (err.code === "ERR_CANCELED") return;

        console.error("Error fetching search results:", err);
        setProducts([]);
        setError("We couldn't load the search results. Please try again.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchSearchResults();

    // naya query aane par purani request cancel (race condition se bachav)
    return () => controller.abort();
  }, [trimmedQuery]);

  return (
    <main
      style={THEME}
      className="min-h-[70vh] bg-[var(--pk-bg)] px-4 py-10 text-[var(--pk-ink)] sm:px-6 sm:py-14 lg:px-8"
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&display=swap');`}
      </style>

      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-[13px] text-gray-500">
          <Link to="/" className="transition hover:text-[#7a0a10]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-800">Search</span>
        </nav>

        {/* Heading */}
        <header className="mt-4 border-b border-[var(--pk-line)] pb-6">
          <h1 className="font-['Fraunces'] text-3xl font-medium text-[var(--pk-maroon)] sm:text-4xl">
            Search Results
          </h1>

          {trimmedQuery ? (
            <p className="mt-3 text-[15px] text-[var(--pk-ink)]/70">
              {loading ? "Searching for " : "Showing results for "}
              <span className="rounded-full bg-[#fbf1dc] px-3 py-1 font-medium text-[#7a0a10]">
                "{trimmedQuery}"
              </span>
              {!loading && !error && (
                <span className="ml-2">
                  ({products.length}{" "}
                  {products.length === 1 ? "design" : "designs"})
                </span>
              )}
            </p>
          ) : (
            <p className="mt-3 text-[15px] text-[var(--pk-ink)]/70">
              Type something in the search bar to find your jewellery.
            </p>
          )}
        </header>

        {/* Content */}
        {!trimmedQuery ? (
          <EmptyState
            title="Start your search"
            text="Search by product name or SKU, for example “PK-59” or “necklace”."
          />
        ) : loading ? (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:gap-6 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="py-24 text-center">
            <p className="text-lg text-[var(--pk-maroon)]">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg bg-[var(--pk-maroon)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--pk-maroon-dark)]"
            >
              Try again
            </button>
          </div>
        ) : products.length === 0 ? (
          <EmptyState
            title="No matching products found"
            text={`We couldn't find anything for “${trimmedQuery}”. Check the spelling or try a different name or SKU.`}
          />
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:gap-6 xl:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard
                key={product._id || product.sku || index}
                product={product}
                wishlist={wishlist}
                setWishlist={setWishlist}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

// Empty / no-result state
const EmptyState = ({ title, text }) => (
  <section className="mx-auto mt-10 flex max-w-xl flex-col items-center rounded-2xl border border-[var(--pk-line)] bg-white px-6 py-16 text-center shadow-sm sm:py-20">
    <span className="grid h-20 w-20 place-items-center rounded-full bg-[#fbf1dc] text-[#8a5200]">
      <FiSearch className="h-9 w-9" />
    </span>

    <h2 className="mt-6 font-['Fraunces'] text-xl font-medium text-[var(--pk-ink)] sm:text-2xl">
      {title}
    </h2>

    <p className="mt-2 max-w-md text-[15px] leading-7 text-[var(--pk-ink)]/70">
      {text}
    </p>

    <Link
      to="/category/all-jewellery"
      className="mt-7 inline-block rounded-full bg-[var(--pk-maroon)] px-8 py-3 text-[15px] font-medium text-[#fbe9c2] transition hover:bg-[var(--pk-maroon-dark)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pk-gold)] focus-visible:ring-offset-2"
    >
      Browse all jewellery
    </Link>
  </section>
);

export default SearchPage;
