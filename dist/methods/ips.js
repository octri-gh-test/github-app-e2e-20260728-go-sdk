"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getIpAddresses = getIpAddresses;
const client_1 = require("../client");
/**
 * Get Paddle IP addresses
 *
 * Returns Paddle IP addresses. You can add these IP addresses to your allowlist.
 * IP addresses returned are for the environment that you're making the request in.
 * For example, making the request to the production base URL returns all
 * production IP addresses.
 */
async function getIpAddresses() {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/ips`,
        operationId: "getIpAddresses",
    });
    return (0, client_1.fromWire)(_resp.data, "IpAddressResponse");
}
