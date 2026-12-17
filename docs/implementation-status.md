# Corporate site implementation

The React site presents client services, the studio’s own apps, and a project inquiry form. The form creates a mail draft or copies the brief locally. It has no submission endpoint, tracking or automatic delivery.

## Email protection

Corporate pages assemble each inbox address on a trusted interaction. The standalone app pages have their own reveal controls. The build scans the generated site for exposed addresses, including links and scripts. This deters basic harvesting. A browser bot capable of interacting with the site or interpreting its code can still retrieve an address.

## Release checks

Check both hostnames, directly load the project and policy routes, and follow the app links into the standalone sites. Test the mobile menu, app switcher and project brief. Verify each address stays hidden on page load and after a synthetic click, then check keyboard and pointer activation.
