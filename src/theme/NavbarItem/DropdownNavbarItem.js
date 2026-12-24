/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
import React, {useState, useRef, useEffect} from 'react';
import clsx from 'clsx';
import {
  useCollapsible,
  Collapsible,
} from '@docusaurus/theme-common';
import NavbarItem from '@theme/NavbarItem';
import NavbarNavLink from '@theme/NavbarItem/NavbarNavLink'
import {useLocation} from "@docusaurus/router";
import {useAllDocsData} from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
const dropdownLinkActiveClass = 'dropdown__link--active';

function isItemActive(item, localPathname) {
  if (localPathname === item.to) {
    return true;
  }

  if (
    item.activeBaseRegex &&
    new RegExp(item.activeBaseRegex).test(localPathname)
  ) {
    return true;
  }

  if (item.activeBasePath && localPathname.startsWith(item.activeBasePath)) {
    return true;
  }

  return false;
}

function containsActiveItems(items, localPathname) {
  return items.some((item) => isItemActive(item, localPathname));
}

function getActiveLabel(items, defaultLabel) {
    const localPathname = useLocation();
    const activeItem = items.find((item) => localPathname.pathname.includes(item.activeBasePath));
    return activeItem?.label ?? defaultLabel;
}

/**
 * Points each platform item to the current page on that platform, if it exists.
 */
function usePlatformItems(items) {
  const {pathname} = useLocation();
  const allDocsData = useAllDocsData();
  const {siteConfig} = useDocusaurusContext();
  const toPlatformPath = (basePath) => siteConfig.baseUrl.replace(/\/$/, '') + basePath;
  const activeItem = items.find((item) => {
    if (!item.activeBasePath) return false;
    const platformPath = toPlatformPath(item.activeBasePath);
    return pathname === platformPath || pathname.startsWith(`${platformPath}/`);
  });
  if (!activeItem) return items;
  const activePlatformPath = toPlatformPath(activeItem.activeBasePath);

  const docPaths = new Set(
    Object.values(allDocsData).flatMap((plugin) =>
      plugin.versions.flatMap((version) => version.docs.map((doc) => doc.path)),
    ),
  );
  const normalizedPathname = pathname.replace(/\/+$/, '');

  return items.map((item) => {
    if (!item.activeBasePath) return item;
    const candidate = toPlatformPath(item.activeBasePath) + normalizedPathname.slice(activePlatformPath.length);
    return docPaths.has(candidate) ? {...item, to: candidate} : item;
  });
}

export function DropdownNavbarItemDesktop({label, items, position, className, ...props}) {
  const dropdownRef = useRef(null);
  const dropdownMenuRef = useRef(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const platformItems = usePlatformItems(items);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!dropdownRef.current || dropdownRef.current.contains(event.target)) {
        return;
      }

      setShowDropdown(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [dropdownRef]);

  if (getActiveLabel(items, label) === "Platform") return null;
  
  return (
    <div
      ref={dropdownRef}
      className={clsx('navbar__item', 'dropdown', 'dropdown--hoverable', {
        'dropdown--right': position === 'right',
        'dropdown--show': showDropdown,
      })}>
      <NavbarNavLink
        className={clsx('navbar__link', className)}
        {...props}
        label={getActiveLabel(items, label)}
        onClick={props.to ? undefined : (e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            setShowDropdown(!showDropdown);
          }
        }}>
        {props.children ?? ""}
      </NavbarNavLink>
      <ul ref={dropdownMenuRef} className="dropdown__menu">
        {platformItems.map((childItemProps, i) => (
          <NavbarItem
            isDropdownItem
            onKeyDown={(e) => {
              if (i === platformItems.length - 1 && e.key === 'Tab') {
                e.preventDefault();
                setShowDropdown(false);
                const nextNavbarItem = dropdownRef.current.nextElementSibling;

                if (nextNavbarItem) {
                  nextNavbarItem.focus();
                }
              }
            }}
            activeClassName={dropdownLinkActiveClass}
            {...childItemProps}
            key={i}
          />
        ))}
      </ul>
    </div>
  );
}

function DropdownNavbarItemMobile({
  items,
  className,
  position: _position,
  // Need to destructure position from props so that it doesn't get passed on.
  ...props
}) {
  const localPathname = useLocation()
  const platformItems = usePlatformItems(items);
  const containsActive = containsActiveItems(items, localPathname.pathname);
  const {collapsed, toggleCollapsed, setCollapsed} = useCollapsible({
    initialState: () => !containsActive,
  }); // Expand/collapse if any item active after a navigation

  useEffect(() => {
    if (containsActive) {
      setCollapsed(!containsActive);
    }
  }, [localPathname, containsActive]);

  return (
    <li
      className={clsx('menu__list-item', {
        'menu__list-item--collapsed': collapsed,
      })}>
      <NavbarNavLink
        role="button"
        className={clsx('menu__link menu__link--sublist', className)}
        {...props}
        onClick={(e) => {
          e.preventDefault();
          toggleCollapsed();
        }}>
        {props.children ?? "Pero"}
      </NavbarNavLink>
      <Collapsible lazy as="ul" className="menu__list" collapsed={collapsed}>
        {platformItems.map((childItemProps, i) => (
          <NavbarItem
            mobile
            isDropdownItem
            onClick={props.onClick}
            activeClassName="menu__link--active"
            {...childItemProps}
            key={i}
          />
        ))}
      </Collapsible>
    </li>
  );
}

export default function DropdownNavbarItem({mobile = false, ...props}) {
  const Comp = mobile ? DropdownNavbarItemMobile : DropdownNavbarItemDesktop;
  return <Comp {...props} />;
}
