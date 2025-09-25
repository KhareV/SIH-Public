"use client";

import React from "react";
import Layout from "../components/layout/Layout";
import ZKPIntegrationTest from "../components/ZKPIntegrationTest";

const ZKPTestPage = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 py-24">
        <div className="container mx-auto px-6">
          <ZKPIntegrationTest />
        </div>
      </div>
    </Layout>
  );
};

export default ZKPTestPage;
