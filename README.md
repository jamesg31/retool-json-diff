## Retool JSON Diff Viewer

This is a custom component library for Retool that provides a diff viewer using [json-diff-kit](https://github.com/RexSkz/json-diff-kit).

## Installation

Requirements:

1. [Node.js](https://nodejs.org/) v20 or later installed in your development environment.
2. [Git](https://git-scm.com/) installed in your development environment.
3. [Admin permissions](https://docs.retool.com/org-users/concepts/permission-groups#default-permission-groups) in Retool.
4. \[Optional\] If you are running self-hosted Retool, setting the [ALLOW_SAME_ORIGIN_OPTION, and SANDBOX_DOMAIN environment variables](https://docs.retool.com/self-hosted/guides/origin-sandbox) is recommended.

Steps:

1. Run `git clone https://github.com/jamesg31/retool-json-diff.git`
2. Run `npm install`
3. Run `npx retool-ccl login`
4. Run `npx retool-ccl publish`

## Usage

To use the editor in your Retool project, simply add the `JSON Diff Viewer` component to your canvas.

Provide the before and after values using the `before` and `after` properties. You can show and hide unchanged lines using `hideUnchangedLines`, which defaults to `true`.

## License

This project is licensed under the GPL-3.0 License - see the [LICENSE](LICENSE) file for details.
