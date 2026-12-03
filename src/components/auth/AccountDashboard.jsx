"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { OrdersHistory } from "@/components/cart/OrdersHistory";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "@/components/shop/WishlistProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { Icon } from "@/components/ui/Icon";
import { formatPrice } from "@/lib/utils";

const accountTabs = [
  { id: "overview", label: "Overview" },
  { id: "profile", label: "Profile & Security" },
  { id: "orders", label: "Orders" },
  { id: "addresses", label: "Addresses" },
  { id: "wishlist", label: "Wishlist" },
];

const initialAddress = {
  label: "",
  name: "",
  phone: "",
  address: "",
  deliveryZone: "insideDhaka",
  isDefault: false,
};

function getOrdersForUser(userId) {
  try {
    const savedOrders = window.localStorage.getItem("rupayon-orders");
    const orders = savedOrders ? JSON.parse(savedOrders) : [];
    if (!Array.isArray(orders)) {
      console.error("Saved order history must be an array.");
      return [];
    }
    return orders.filter(
      (order) =>
        order &&
        typeof order.orderId === "string" &&
        order.userId === userId,
    );
  } catch (error) {
    console.error("Could not read the account order history.", error);
    return [];
  }
}

export function AccountDashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab") || "overview";
  const activeTab = accountTabs.some((tab) => tab.id === requestedTab)
    ? requestedTab
    : "overview";
  const {
    user,
    addresses,
    isHydrated,
    updateProfile,
    changePassword,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
  } = useAuth();
  const { wishlistItems, isHydrated: isWishlistHydrated } = useWishlist();
  const { addItem } = useCart();
  const [orders, setOrders] = useState([]);
  const [profile, setProfile] = useState({ name: "", email: "", phone: "" });
  const [profileError, setProfileError] = useState("");
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");
  const [addressForm, setAddressForm] = useState(initialAddress);
  const [editingAddressId, setEditingAddressId] = useState("");
  const [addressError, setAddressError] = useState("");

  useEffect(() => {
    if (!isHydrated || !user) {
      return;
    }
    const timeoutId = window.setTimeout(() => {
      setProfile({ name: user.name, email: user.email, phone: user.phone });
      setOrders(getOrdersForUser(user.id));
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [isHydrated, user]);

  function selectTab(tab) {
    router.push(`/account?tab=${tab}`, { scroll: false });
  }

  function handleProfileSubmit(event) {
    event.preventDefault();
    setProfileError("");
    try {
      updateProfile(profile);
    } catch (error) {
      setProfileError(
        error instanceof Error ? error.message : "Could not update your profile.",
      );
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault();
    setPasswordError("");
    try {
      await changePassword(passwords);
      setPasswords({ currentPassword: "", newPassword: "" });
    } catch (error) {
      setPasswordError(
        error instanceof Error ? error.message : "Could not update your password.",
      );
    }
  }

  function startAddressEdit(address) {
    setEditingAddressId(address.id);
    setAddressForm({ ...address });
    setAddressError("");
  }

  function resetAddressForm() {
    setEditingAddressId("");
    setAddressForm(initialAddress);
    setAddressError("");
  }

  function handleAddressSubmit(event) {
    event.preventDefault();
    setAddressError("");
    try {
      if (editingAddressId) {
        updateAddress(editingAddressId, addressForm);
      } else {
        addAddress(addressForm);
      }
      resetAddressForm();
    } catch (error) {
      setAddressError(
        error instanceof Error ? error.message : "Could not save this address.",
      );
    }
  }

  if (!isHydrated) {
    return (
      <section className="site-container min-h-[55vh] py-16" role="status">
        Loading your account…
      </section>
    );
  }

  if (!user) {
    return (
      <section className="site-container min-h-[55vh] py-12 sm:py-16">
        <div className="mx-auto max-w-xl rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-6 text-center shadow-peony-sm sm:p-10">
          <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-lavender-light text-lavender">
            <Icon className="size-6" name="verified" />
          </span>
          <Badge variant="lavender">Rupayon Account</Badge>
          <h1 className="mt-3 font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
            Your account, thoughtfully kept
          </h1>
          <p className="mx-auto mt-3 max-w-md font-sans text-body-md leading-relaxed text-on-surface-variant">
            Sign in to manage your profile, saved delivery addresses, wishlist,
            and orders.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              as={Link}
              href={`/login?redirect=${encodeURIComponent(`/account?tab=${activeTab}`)}`}
              size="lg"
            >
              Sign In
            </Button>
            <Button
              as={Link}
              href={`/signup?redirect=${encodeURIComponent(`/account?tab=${activeTab}`)}`}
              size="lg"
              variant="lavender"
            >
              Create Account
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="site-container min-h-[55vh] py-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-outline-variant/50 pb-5">
        <div className="min-w-0">
          <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Rupayon · Your Account
          </p>
          <h1 className="mt-1 break-words font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
            Hello, {user.name.split(" ")[0]}
          </h1>
        </div>
        <Badge variant="lavender">Member</Badge>
      </div>

      <nav
        aria-label="Account sections"
        className="mt-5 flex gap-2 overflow-x-auto pb-2"
      >
        {accountTabs.map((tab) => (
          <button
            aria-current={activeTab === tab.id ? "page" : undefined}
            className={`min-h-10 shrink-0 rounded-full border px-3 font-sans text-label-sm font-semibold transition sm:px-4 ${
              activeTab === tab.id
                ? "border-primary bg-primary text-on-primary"
                : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary hover:text-primary"
            }`}
            key={tab.id}
            onClick={() => selectTab(tab.id)}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="mt-6 min-w-0">
        {activeTab === "overview" ? (
          <div>
            <div className="grid gap-3 min-[480px]:grid-cols-3">
              {[
                {
                  label: "Orders",
                  value: orders.length,
                  icon: "package",
                  tab: "orders",
                },
                {
                  label: "Saved addresses",
                  value: addresses.length,
                  icon: "truck",
                  tab: "addresses",
                },
                {
                  label: "Wishlist pieces",
                  value: isWishlistHydrated ? wishlistItems.length : "…",
                  icon: "heart",
                  tab: "wishlist",
                },
              ].map((stat) => (
                <button
                  className="flex min-w-0 items-center gap-3 rounded-2xl border border-outline-variant/70 bg-surface-container-lowest p-4 text-left shadow-peony-sm transition hover:border-primary/50"
                  key={stat.label}
                  onClick={() => selectTab(stat.tab)}
                  type="button"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-fixed text-primary">
                    <Icon className="size-5" name={stat.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-headline-sm font-semibold text-on-surface">
                      {stat.value}
                    </span>
                    <span className="block break-words font-sans text-label-sm text-on-surface-variant">
                      {stat.label}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-3xl border border-outline-variant/70 bg-gradient-to-br from-primary-fixed/50 via-surface-container-lowest to-lavender-light/60 p-5 sm:p-7">
              <p className="font-sans text-body-sm leading-relaxed text-on-surface-variant">
                Keep your Rupayon details close at hand for a smoother checkout
                and order tracking experience.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button onClick={() => selectTab("profile")} size="sm" variant="outline">
                  Edit profile
                </Button>
                <Button onClick={() => selectTab("addresses")} size="sm" variant="soft">
                  Manage addresses
                </Button>
                <Button as={Link} href="/shop" size="sm" variant="white">
                  Explore the shop
                </Button>
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === "profile" ? (
          <div className="grid min-w-0 gap-5 lg:grid-cols-2">
            <form
              className="min-w-0 space-y-4 rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-5 shadow-peony-sm sm:p-6"
              onSubmit={handleProfileSubmit}
            >
              <div>
                <h2 className="font-display text-headline-sm font-semibold text-on-surface">
                  Profile details
                </h2>
                <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
                  Update the contact details used for your account.
                </p>
              </div>
              {[
                { id: "account-name", label: "Full name", field: "name", type: "text" },
                { id: "account-email", label: "Email address", field: "email", type: "email" },
                { id: "account-phone", label: "Phone number", field: "phone", type: "tel" },
              ].map((field) => (
                <FormField htmlFor={field.id} key={field.id} label={field.label}>
                  <input
                    autoComplete={
                      field.field === "name"
                        ? "name"
                        : field.field === "email"
                          ? "email"
                          : "tel"
                    }
                    className={inputClassName}
                    id={field.id}
                    maxLength={field.field === "email" ? 254 : 100}
                    onChange={(event) =>
                      setProfile((current) => ({
                        ...current,
                        [field.field]: event.target.value,
                      }))
                    }
                    required
                    type={field.type}
                    value={profile[field.field]}
                  />
                </FormField>
              ))}
              {profileError ? (
                <p className="font-sans text-body-sm text-error" role="alert">
                  {profileError}
                </p>
              ) : null}
              <Button type="submit">Save Profile</Button>
            </form>

            <form
              className="min-w-0 space-y-4 rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-5 shadow-peony-sm sm:p-6"
              onSubmit={handlePasswordSubmit}
            >
              <div>
                <h2 className="font-display text-headline-sm font-semibold text-on-surface">
                  Password &amp; security
                </h2>
                <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
                  Choose a new password with at least 8 characters.
                </p>
              </div>
              <FormField htmlFor="current-password" label="Current password">
                <input
                  autoComplete="current-password"
                  className={inputClassName}
                  id="current-password"
                  onChange={(event) =>
                    setPasswords((current) => ({
                      ...current,
                      currentPassword: event.target.value,
                    }))
                  }
                  required
                  type="password"
                  value={passwords.currentPassword}
                />
              </FormField>
              <FormField htmlFor="new-password" label="New password">
                <input
                  autoComplete="new-password"
                  className={inputClassName}
                  id="new-password"
                  minLength={8}
                  onChange={(event) =>
                    setPasswords((current) => ({
                      ...current,
                      newPassword: event.target.value,
                    }))
                  }
                  required
                  type="password"
                  value={passwords.newPassword}
                />
              </FormField>
              {passwordError ? (
                <p className="font-sans text-body-sm text-error" role="alert">
                  {passwordError}
                </p>
              ) : null}
              <Button type="submit" variant="lavender">
                Change Password
              </Button>
            </form>
          </div>
        ) : null}

        {activeTab === "orders" ? <OrdersHistory userId={user.id} /> : null}

        {activeTab === "addresses" ? (
          <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-headline-sm font-semibold text-on-surface">
                  Saved delivery addresses
                </h2>
                <Badge variant="soft">{addresses.length} saved</Badge>
              </div>
              {addresses.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-outline-variant bg-surface-container-lowest p-5 font-sans text-body-sm text-on-surface-variant">
                  You have not saved an address yet. Add one to speed up checkout.
                </div>
              ) : (
                addresses.map((address) => (
                  <article
                    className="min-w-0 rounded-2xl border border-outline-variant/70 bg-surface-container-lowest p-4 shadow-peony-sm"
                    key={address.id}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="break-words font-display text-body-lg font-semibold text-on-surface">
                            {address.label}
                          </h3>
                          {address.isDefault ? (
                            <Badge variant="lavender">Default</Badge>
                          ) : null}
                        </div>
                        <p className="mt-1 break-words font-sans text-body-sm font-medium text-on-surface">
                          {address.name} · {address.phone}
                        </p>
                        <p className="mt-1 break-words font-sans text-body-sm text-on-surface-variant">
                          {address.address}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button
                        onClick={() => startAddressEdit(address)}
                        size="sm"
                        variant="outline"
                      >
                        Edit
                      </Button>
                      {!address.isDefault ? (
                        <Button
                          onClick={() => {
                            try {
                              setDefaultAddress(address.id);
                            } catch (error) {
                              setAddressError(
                                error instanceof Error
                                  ? error.message
                                  : "Could not update the default address.",
                              );
                            }
                          }}
                          size="sm"
                          variant="soft"
                        >
                          Set default
                        </Button>
                      ) : null}
                      <Button
                        onClick={() => {
                          try {
                            deleteAddress(address.id);
                            if (editingAddressId === address.id) {
                              resetAddressForm();
                            }
                          } catch (error) {
                            setAddressError(
                              error instanceof Error
                                ? error.message
                                : "Could not delete this address.",
                            );
                          }
                        }}
                        size="sm"
                        variant="ghost"
                      >
                        Delete
                      </Button>
                    </div>
                  </article>
                ))
              )}
            </div>

            <form
              className="min-w-0 space-y-4 rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-5 shadow-peony-sm sm:p-6"
              onSubmit={handleAddressSubmit}
            >
              <div>
                <h2 className="font-display text-headline-sm font-semibold text-on-surface">
                  {editingAddressId ? "Edit address" : "Add an address"}
                </h2>
                <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
                  Save the delivery details for a future order.
                </p>
              </div>
              {[
                { id: "address-label", field: "label", label: "Address label", placeholder: "Home, Work…" },
                { id: "address-name", field: "name", label: "Recipient name", placeholder: "" },
                { id: "address-phone", field: "phone", label: "Phone number", placeholder: "" },
              ].map((field) => (
                <FormField htmlFor={field.id} key={field.id} label={field.label}>
                  <input
                    className={inputClassName}
                    id={field.id}
                    maxLength={field.field === "label" ? 40 : 100}
                    onChange={(event) =>
                      setAddressForm((current) => ({
                        ...current,
                        [field.field]: event.target.value,
                      }))
                    }
                    placeholder={field.placeholder}
                    required
                    type={field.field === "phone" ? "tel" : "text"}
                    value={addressForm[field.field]}
                  />
                </FormField>
              ))}
              <FormField htmlFor="saved-address" label="Full delivery address">
                <textarea
                  className={`${inputClassName} min-h-24 resize-y`}
                  id="saved-address"
                  maxLength={500}
                  minLength={8}
                  onChange={(event) =>
                    setAddressForm((current) => ({
                      ...current,
                      address: event.target.value,
                    }))
                  }
                  required
                  rows={3}
                  value={addressForm.address}
                />
              </FormField>
              <FormField htmlFor="saved-address-zone" label="Delivery zone">
                <select
                  className={inputClassName}
                  id="saved-address-zone"
                  onChange={(event) =>
                    setAddressForm((current) => ({
                      ...current,
                      deliveryZone: event.target.value,
                    }))
                  }
                  value={addressForm.deliveryZone}
                >
                  <option value="insideDhaka">Inside Dhaka</option>
                  <option value="outsideDhaka">Outside Dhaka</option>
                </select>
              </FormField>
              <label className="flex items-center gap-2 font-sans text-body-sm text-on-surface">
                <input
                  checked={addressForm.isDefault}
                  className="size-4 accent-primary"
                  onChange={(event) =>
                    setAddressForm((current) => ({
                      ...current,
                      isDefault: event.target.checked,
                    }))
                  }
                  type="checkbox"
                />
                Make this my default address
              </label>
              {addressError ? (
                <p className="font-sans text-body-sm text-error" role="alert">
                  {addressError}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-2">
                <Button type="submit">
                  {editingAddressId ? "Save Changes" : "Save Address"}
                </Button>
                {editingAddressId ? (
                  <Button onClick={resetAddressForm} type="button" variant="outline">
                    Cancel
                  </Button>
                ) : null}
              </div>
            </form>
          </div>
        ) : null}

        {activeTab === "wishlist" ? (
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-headline-sm font-semibold text-on-surface">
                Saved pieces
              </h2>
              <Badge variant="lavender">
                {isWishlistHydrated ? wishlistItems.length : "…"} favourites
              </Badge>
            </div>
            {!isWishlistHydrated ? (
              <p className="py-8 text-center font-sans text-body-sm text-on-surface-variant">
                Loading your saved pieces…
              </p>
            ) : wishlistItems.length === 0 ? (
              <div className="rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-8 text-center shadow-peony-sm">
                <Icon className="mx-auto size-7 text-lavender" name="heart" />
                <p className="mt-3 font-display text-headline-sm font-semibold text-on-surface">
                  No saved favourites yet
                </p>
                <Button as={Link} className="mt-4" href="/shop" variant="soft">
                  Explore the shop
                </Button>
              </div>
            ) : (
              <div className="grid min-w-0 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-3">
                {wishlistItems.map((product) => (
                  <article
                    className="flex min-w-0 gap-3 rounded-2xl border border-outline-variant/70 bg-surface-container-lowest p-3 shadow-peony-sm"
                    key={product.slug}
                  >
                    <Link
                      aria-label={`View ${product.title}`}
                      className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-surface-container-low"
                      href={`/products/${product.slug}`}
                    >
                      <Image
                        alt={product.title}
                        className="object-cover"
                        fill
                        sizes="80px"
                        src={product.image}
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col items-start">
                      <Link
                        className="line-clamp-2 font-display text-body-sm font-semibold text-on-surface hover:text-primary"
                        href={`/products/${product.slug}`}
                      >
                        {product.title}
                      </Link>
                      <p className="mt-1 font-sans text-label-sm font-semibold text-primary">
                        {formatPrice(product.price)}
                      </p>
                      <Button
                        className="mt-auto min-h-8 px-3 text-[10px]"
                        disabled={(product.stock ?? 0) <= 0}
                        onClick={() =>
                          addItem(product, 1, undefined, { openCart: false })
                        }
                        size="sm"
                        variant="outline"
                      >
                        <Icon className="size-3.5" name="bag" />
                        Add to bag
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
